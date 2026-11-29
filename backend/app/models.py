from datetime import datetime, timezone
from sqlalchemy import Boolean, Column, DateTime, Float, ForeignKey, Integer, String, Text
from sqlalchemy.orm import relationship

from app.database import Base


def utc_now() -> datetime:
    return datetime.now(timezone.utc)


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(120), nullable=False)
    email = Column(String(200), unique=True, index=True, nullable=False)
    hashed_password = Column(String(255), nullable=False)

    age = Column(Integer, default=28)
    height_cm = Column(Float, default=176.0)
    current_weight_kg = Column(Float, default=78.4)
    target_weight_kg = Column(Float, default=74.0)
    fitness_goal = Column(String(64), default="Muscle building")
    activity_level = Column(String(64), default="Moderately active")
    dietary_preference = Column(String(64), default="Eggetarian")
    food_allergies_json = Column(Text, default='["Peanuts"]')
    workout_experience = Column(String(64), default="Intermediate")
    available_workout_days = Column(Integer, default=4)
    equipment_availability = Column(String(255), default="Full gym + dumbbells at home")
    created_at = Column(DateTime, default=utc_now)

    meals = relationship("MealEntry", back_populates="user", cascade="all, delete-orphan")
    workout_completions = relationship(
        "WorkoutCompletion", back_populates="user", cascade="all, delete-orphan"
    )
    progress_records = relationship(
        "ProgressRecord", back_populates="user", cascade="all, delete-orphan"
    )
    conversations = relationship(
        "ConversationModel", back_populates="user", cascade="all, delete-orphan"
    )


class MealEntry(Base):
    __tablename__ = "meal_entries"

    id = Column(String(64), primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    name = Column(String(200), nullable=False)
    slot = Column(String(64), nullable=False)
    serving = Column(String(120), nullable=False)
    calories = Column(Integer, nullable=False)
    protein_g = Column(Integer, nullable=False)
    carbs_g = Column(Integer, nullable=False)
    fats_g = Column(Integer, nullable=False)
    image_url = Column(Text, default="")
    diet_tags_json = Column(Text, default="[]")
    logged = Column(Boolean, default=False)
    created_at = Column(DateTime, default=utc_now)

    user = relationship("User", back_populates="meals")


class WorkoutCompletion(Base):
    __tablename__ = "workout_completions"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    day_name = Column(String(32), nullable=False)
    exercise_id = Column(String(64), nullable=False)
    completed = Column(Boolean, default=False)
    updated_at = Column(DateTime, default=utc_now, onupdate=utc_now)

    user = relationship("User", back_populates="workout_completions")


class ProgressRecord(Base):
    __tablename__ = "progress_records"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    date_label = Column(String(32), nullable=False)
    weight_kg = Column(Float, nullable=False)
    calories = Column(Integer, nullable=False)
    protein_g = Column(Integer, nullable=False)
    workouts_completed = Column(Integer, nullable=False)
    created_at = Column(DateTime, default=utc_now)

    user = relationship("User", back_populates="progress_records")


class ConversationModel(Base):
    __tablename__ = "conversations"

    id = Column(String(64), primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    title = Column(String(200), nullable=False)
    updated_at = Column(DateTime, default=utc_now, onupdate=utc_now)

    user = relationship("User", back_populates="conversations")
    messages = relationship(
        "MessageModel", back_populates="conversation", cascade="all, delete-orphan"
    )


class MessageModel(Base):
    __tablename__ = "messages"

    id = Column(String(64), primary_key=True)
    conversation_id = Column(
        String(64), ForeignKey("conversations.id"), nullable=False, index=True
    )
    role = Column(String(20), nullable=False)
    content = Column(Text, nullable=False)
    blocks_json = Column(Text, nullable=True)
    timestamp_label = Column(String(32), nullable=False)
    created_at = Column(DateTime, default=utc_now)

    conversation = relationship("ConversationModel", back_populates="messages")
