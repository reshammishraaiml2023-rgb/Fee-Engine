from typing import List, Optional
from pydantic import BaseModel, Field


class RegisterRequest(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    email: str = Field(min_length=3, max_length=200)
    password: str = Field(min_length=4, max_length=128)


class LoginRequest(BaseModel):
    email: str
    password: str


class ProfileSchema(BaseModel):
    name: str
    email: str
    age: int
    heightCm: float
    currentWeightKg: float
    targetWeightKg: float
    fitnessGoal: str
    activityLevel: str
    dietaryPreference: str
    foodAllergies: List[str]
    workoutExperience: str
    availableWorkoutDays: int
    equipmentAvailability: str


class MealCreateRequest(BaseModel):
    name: str
    slot: str
    serving: str
    calories: int
    proteinG: int
    carbsG: int
    fatsG: int
    imageUrl: str = ""
    dietTags: List[str] = []
    logged: bool = True


class WorkoutToggleRequest(BaseModel):
    dayName: str
    exerciseId: str
    completed: bool


class AgentChatRequest(BaseModel):
    conversationId: Optional[str] = None
    message: str = Field(min_length=1)
    stream: bool = True
