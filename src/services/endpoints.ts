/**
 * Centralized API endpoint definitions for the future Python FastAPI backend.
 * All AI coaching, meal planning, and workout generation calls route through
 * the backend—never directly from the browser to external LLM providers.
 */
export const API_ENDPOINTS = {
  AUTH_REGISTER: '/api/auth/register',
  AUTH_LOGIN: '/api/auth/login',
  PROFILE: '/api/profile',
  AGENT_CHAT: '/api/agent/chat',
  CONVERSATIONS: '/api/conversations',
  NUTRITION_SUMMARY: '/api/nutrition/summary',
  MEAL_PLANS: '/api/meal-plans',
  WORKOUT_PLANS: '/api/workout-plans',
  PROGRESS: '/api/progress',
} as const
