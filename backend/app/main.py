from contextlib import asynccontextmanager
from datetime import datetime
import json
import os
import uuid

from fastapi import Depends, FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from google import genai
from google.genai import types
from sqlalchemy.orm import Session

from app import config  # noqa: F401
from app.auth import (
    create_access_token,
    get_current_user,
    hash_password,
    verify_password,
)
from app.database import Base, SessionLocal, engine, get_db
from app.models import (
    ConversationModel,
    MealEntry,
    MessageModel,
    ProgressRecord,
    User,
    WorkoutCompletion,
)
from app.schemas import (
    AgentChatRequest,
    LoginRequest,
    MealCreateRequest,
    ProfileSchema,
    RegisterRequest,
    WorkoutToggleRequest,
)
from app.seed import ensure_demo_user, seed_user_workspace


@asynccontextmanager
async def lifespan(_app: FastAPI):
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        ensure_demo_user(db)
    finally:
        db.close()
    yield


app = FastAPI(title="FitMind AI Backend", version="1.0.0", lifespan=lifespan)

cors_origins = [
    origin.strip()
    for origin in os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def serialize_profile(user: User) -> dict:
    return {
        "name": user.name,
        "email": user.email,
        "age": user.age,
        "heightCm": user.height_cm,
        "currentWeightKg": user.current_weight_kg,
        "targetWeightKg": user.target_weight_kg,
        "fitnessGoal": user.fitness_goal,
        "activityLevel": user.activity_level,
        "dietaryPreference": user.dietary_preference,
        "foodAllergies": json.loads(user.food_allergies_json or "[]"),
        "workoutExperience": user.workout_experience,
        "availableWorkoutDays": user.available_workout_days,
        "equipmentAvailability": user.equipment_availability,
    }


@app.get("/api/health")
def health_check():
    has_gemini = bool(os.getenv("GEMINI_API_KEY", "").strip())
    return {"status": "ok", "geminiConfigured": has_gemini}


@app.post("/api/auth/register")
def register(payload: RegisterRequest, db: Session = Depends(get_db)):
    existing = db.query(User).filter(User.email == payload.email.lower()).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="An account with this email already exists.",
        )

    user = User(
        name=payload.name.strip(),
        email=payload.email.lower().strip(),
        hashed_password=hash_password(payload.password),
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    seed_user_workspace(db, user)

    token = create_access_token(user.id, user.email)
    return {"token": token, "user": serialize_profile(user)}


@app.post("/api/auth/login")
def login(payload: LoginRequest, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == payload.email.lower().strip()).first()
    if not user or not verify_password(payload.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password.",
        )
    token = create_access_token(user.id, user.email)
    return {"token": token, "user": serialize_profile(user)}


@app.get("/api/profile")
def get_profile(current_user: User = Depends(get_current_user)):
    return serialize_profile(current_user)


@app.put("/api/profile")
def update_profile(
    payload: ProfileSchema,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    current_user.name = payload.name
    current_user.age = payload.age
    current_user.height_cm = payload.heightCm
    current_user.current_weight_kg = payload.currentWeightKg
    current_user.target_weight_kg = payload.targetWeightKg
    current_user.fitness_goal = payload.fitnessGoal
    current_user.activity_level = payload.activityLevel
    current_user.dietary_preference = payload.dietaryPreference
    current_user.food_allergies_json = json.dumps(payload.foodAllergies)
    current_user.workout_experience = payload.workoutExperience
    current_user.available_workout_days = payload.availableWorkoutDays
    current_user.equipment_availability = payload.equipmentAvailability
    db.commit()
    db.refresh(current_user)
    return serialize_profile(current_user)


@app.get("/api/nutrition/summary")
def get_nutrition_summary(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    entries = (
        db.query(MealEntry)
        .filter(MealEntry.user_id == current_user.id)
        .order_by(MealEntry.created_at.asc())
        .all()
    )
    return {
        "date": datetime.now().strftime("%Y-%m-%d"),
        "meals": [
            {
                "id": m.id,
                "name": m.name,
                "slot": m.slot,
                "serving": m.serving,
                "calories": m.calories,
                "proteinG": m.protein_g,
                "carbsG": m.carbs_g,
                "fatsG": m.fats_g,
                "imageUrl": m.image_url,
                "dietTags": json.loads(m.diet_tags_json or "[]"),
                "logged": m.logged,
            }
            for m in entries
        ],
    }


@app.post("/api/meal-plans")
def add_meal_entry(
    payload: MealCreateRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    meal = MealEntry(
        id=f"meal-{uuid.uuid4().hex[:10]}",
        user_id=current_user.id,
        name=payload.name,
        slot=payload.slot,
        serving=payload.serving,
        calories=payload.calories,
        protein_g=payload.proteinG,
        carbs_g=payload.carbsG,
        fats_g=payload.fatsG,
        image_url=payload.imageUrl,
        diet_tags_json=json.dumps(payload.dietTags),
        logged=payload.logged,
    )
    db.add(meal)
    db.commit()
    db.refresh(meal)
    return {
        "id": meal.id,
        "name": meal.name,
        "slot": meal.slot,
        "serving": meal.serving,
        "calories": meal.calories,
        "proteinG": meal.protein_g,
        "carbsG": meal.carbs_g,
        "fatsG": meal.fats_g,
        "imageUrl": meal.image_url,
        "dietTags": json.loads(meal.diet_tags_json or "[]"),
        "logged": meal.logged,
    }


@app.patch("/api/meal-plans/{meal_id}/toggle")
def toggle_meal_entry(
    meal_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    meal = (
        db.query(MealEntry)
        .filter(MealEntry.id == meal_id, MealEntry.user_id == current_user.id)
        .first()
    )
    if not meal:
        raise HTTPException(status_code=404, detail="Meal not found.")
    meal.logged = not meal.logged
    db.commit()
    return {"id": meal.id, "logged": meal.logged}


@app.get("/api/workout-plans")
def get_workout_completions(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    rows = (
        db.query(WorkoutCompletion)
        .filter(WorkoutCompletion.user_id == current_user.id)
        .all()
    )
    return [
        {"dayName": r.day_name, "exerciseId": r.exercise_id, "completed": r.completed}
        for r in rows
    ]


@app.post("/api/workout-plans/toggle")
def toggle_workout_exercise(
    payload: WorkoutToggleRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    row = (
        db.query(WorkoutCompletion)
        .filter(
            WorkoutCompletion.user_id == current_user.id,
            WorkoutCompletion.day_name == payload.dayName,
            WorkoutCompletion.exercise_id == payload.exerciseId,
        )
        .first()
    )
    if row:
        row.completed = payload.completed
    else:
        row = WorkoutCompletion(
            user_id=current_user.id,
            day_name=payload.dayName,
            exercise_id=payload.exerciseId,
            completed=payload.completed,
        )
        db.add(row)
    db.commit()
    return {"dayName": payload.dayName, "exerciseId": payload.exerciseId, "completed": payload.completed}


@app.get("/api/progress")
def get_progress(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    rows = (
        db.query(ProgressRecord)
        .filter(ProgressRecord.user_id == current_user.id)
        .order_by(ProgressRecord.id.asc())
        .all()
    )
    return [
        {
            "date": r.date_label,
            "weightKg": r.weight_kg,
            "calories": r.calories,
            "proteinG": r.protein_g,
            "workoutsCompleted": r.workouts_completed,
        }
        for r in rows
    ]


@app.get("/api/conversations")
def get_conversations(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    convs = (
        db.query(ConversationModel)
        .filter(ConversationModel.user_id == current_user.id)
        .order_by(ConversationModel.updated_at.desc())
        .all()
    )
    result = []
    for conv in convs:
        msgs = (
            db.query(MessageModel)
            .filter(MessageModel.conversation_id == conv.id)
            .order_by(MessageModel.created_at.asc())
            .all()
        )
        result.append(
            {
                "id": conv.id,
                "title": conv.title,
                "updatedAt": conv.updated_at.strftime("%b %d, %I:%M %p") if conv.updated_at else "Now",
                "messages": [
                    {
                        "id": m.id,
                        "role": m.role,
                        "content": m.content,
                        "timestamp": m.timestamp_label,
                        "blocks": json.loads(m.blocks_json) if m.blocks_json else None,
                    }
                    for m in msgs
                ],
            }
        )
    return result


@app.post("/api/agent/chat")
def agent_chat(
    payload: AgentChatRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    gemini_key = os.getenv("GEMINI_API_KEY", "").strip()
    if not gemini_key:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="GEMINI_API_KEY is not set in backend/.env. Add your key and restart the backend.",
        )

    conv_id = payload.conversationId or f"conv-{uuid.uuid4().hex[:10]}"
    conv = (
        db.query(ConversationModel)
        .filter(ConversationModel.id == conv_id, ConversationModel.user_id == current_user.id)
        .first()
    )
    if not conv:
        conv = ConversationModel(
            id=conv_id,
            user_id=current_user.id,
            title=payload.message[:42],
        )
        db.add(conv)
        db.flush()

    now_label = datetime.now().strftime("%I:%M %p")
    user_msg = MessageModel(
        id=f"msg-{uuid.uuid4().hex[:10]}",
        conversation_id=conv_id,
        role="user",
        content=payload.message,
        timestamp_label=now_label,
    )
    db.add(user_msg)
    db.commit()

    allergies = json.loads(current_user.food_allergies_json or "[]")
    system_instruction = (
        "You are FitMind AI, a helpful, evidence-informed personal nutrition and fitness coach. "
        "Adapt all advice to the user's profile: "
        f"Name={current_user.name}, Age={current_user.age}, Height={current_user.height_cm}cm, "
        f"CurrentWeight={current_user.current_weight_kg}kg, TargetWeight={current_user.target_weight_kg}kg, "
        f"Goal={current_user.fitness_goal}, Activity={current_user.activity_level}, "
        f"Diet={current_user.dietary_preference}, Allergies={allergies}, "
        f"Experience={current_user.workout_experience}, Days/Week={current_user.available_workout_days}, "
        f"Equipment={current_user.equipment_availability}. "
        "Keep answers concise, practical, and structured with clear headings/bullet points. "
        "Never diagnose medical conditions or prescribe extreme calorie deficits."
    )

    client = genai.Client(api_key=gemini_key)

    def sse_generator():
        accumulated = []
        try:
            for chunk in client.models.generate_content_stream(
                model="gemini-3.8-flash",
                contents=payload.message,
                config=types.GenerateContentConfig(
                    system_instruction=system_instruction,
                ),
            ):
                if chunk.text:
                    accumulated.append(chunk.text)
                    yield f"data: {json.dumps({'delta': chunk.text, 'conversationId': conv_id})}\n\n"
        except Exception as exc:
            yield f"data: {json.dumps({'error': str(exc)})}\n\n"
            return

        full_text = "".join(accumulated).strip()
        if full_text:
            save_db = SessionLocal()
            try:
                save_db.add(
                    MessageModel(
                        id=f"msg-{uuid.uuid4().hex[:10]}",
                        conversation_id=conv_id,
                        role="assistant",
                        content=full_text,
                        timestamp_label=datetime.now().strftime("%I:%M %p"),
                    )
                )
                save_db.commit()
            finally:
                save_db.close()

        yield "data: [DONE]\n\n"

    return StreamingResponse(sse_generator(), media_type="text/event-stream")
