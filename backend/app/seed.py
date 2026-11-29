import json
import uuid
from sqlalchemy.orm import Session

from app.auth import hash_password
from app.models import (
    ConversationModel,
    MealEntry,
    MessageModel,
    ProgressRecord,
    User,
)


def seed_user_workspace(db: Session, user: User) -> None:
    """Populate initial sample meals, progress history, and a starter conversation for a new user."""
    starter_meals = [
        {
            "name": "High-Protein Berry & Chia Oats with Boiled Eggs",
            "slot": "Breakfast",
            "serving": "1 bowl (320 g) + 2 eggs",
            "calories": 485,
            "protein_g": 28,
            "carbs_g": 54,
            "fats_g": 16,
            "image_url": "https://images.unsplash.com/photo-1517673132405-a56a62b18caf?auto=format&fit=crop&w=600&q=80",
            "diet_tags": ["Eggetarian", "Non-vegetarian"],
            "logged": True,
        },
        {
            "name": "Herb-Spiced Paneer Quinoa Bowl & Roasted Greens",
            "slot": "Lunch",
            "serving": "1 large bowl (410 g)",
            "calories": 610,
            "protein_g": 36,
            "carbs_g": 62,
            "fats_g": 22,
            "image_url": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
            "diet_tags": ["Vegetarian", "Eggetarian", "Non-vegetarian"],
            "logged": True,
        },
        {
            "name": "Greek Yogurt Parfait with Pumpkin Seeds & Honey",
            "slot": "Evening Snacks",
            "serving": "1 cup (210 g)",
            "calories": 265,
            "protein_g": 19,
            "carbs_g": 24,
            "fats_g": 9,
            "image_url": "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80",
            "diet_tags": ["Vegetarian", "Eggetarian", "Non-vegetarian"],
            "logged": False,
        },
        {
            "name": "Lentil & Tofu Stir-Fry with Brown Rice",
            "slot": "Dinner",
            "serving": "1 plate (390 g)",
            "calories": 540,
            "protein_g": 34,
            "carbs_g": 66,
            "fats_g": 14,
            "image_url": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
            "diet_tags": ["Vegan", "Vegetarian", "Eggetarian", "Non-vegetarian"],
            "logged": False,
        },
    ]

    for m in starter_meals:
        db.add(
            MealEntry(
                id=f"meal-{uuid.uuid4().hex[:10]}",
                user_id=user.id,
                name=m["name"],
                slot=m["slot"],
                serving=m["serving"],
                calories=m["calories"],
                protein_g=m["protein_g"],
                carbs_g=m["carbs_g"],
                fats_g=m["fats_g"],
                image_url=m["image_url"],
                diet_tags_json=json.dumps(m["diet_tags"]),
                logged=m["logged"],
            )
        )

    starter_progress = [
        ("Oct 12", 80.2, 2380, 128, 3),
        ("Oct 19", 79.8, 2420, 135, 4),
        ("Oct 26", 79.5, 2450, 139, 4),
        ("Nov 02", 79.1, 2410, 142, 3),
        ("Nov 09", 78.9, 2480, 145, 4),
        ("Nov 16", 78.6, 2460, 144, 5),
        ("Nov 23", 78.4, 2440, 146, 4),
    ]
    for date_label, weight_kg, calories, protein_g, workouts_completed in starter_progress:
        db.add(
            ProgressRecord(
                user_id=user.id,
                date_label=date_label,
                weight_kg=weight_kg,
                calories=calories,
                protein_g=protein_g,
                workouts_completed=workouts_completed,
            )
        )

    conv_id = f"conv-{uuid.uuid4().hex[:10]}"
    conv = ConversationModel(
        id=conv_id,
        user_id=user.id,
        title="Welcome to FitMind AI Coach",
    )
    db.add(conv)
    db.flush()

    db.add(
        MessageModel(
            id=f"msg-{uuid.uuid4().hex[:10]}",
            conversation_id=conv_id,
            role="assistant",
            content=(
                f"Hi {user.name.split()[0]}! Your profile is synced with the FitMind AI backend. "
                "Ask me anything about your nutrition, macros, meal prep, or gym routine."
            ),
            blocks_json=None,
            timestamp_label="Now",
        )
    )
    db.commit()


def ensure_demo_user(db: Session) -> User:
    existing = db.query(User).filter(User.email == "aarav.sharma@example.com").first()
    if existing:
        return existing

    demo = User(
        name="Aarav Sharma",
        email="aarav.sharma@example.com",
        hashed_password=hash_password("fitmind123"),
    )
    db.add(demo)
    db.commit()
    db.refresh(demo)
    seed_user_workspace(db, demo)
    return demo
