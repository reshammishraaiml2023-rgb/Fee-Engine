import { API_ENDPOINTS } from '@/services/endpoints'
import type {
  Conversation,
  MealItem,
  ProgressEntry,
  UserProfile,
} from '@/types'

const configuredApiUrl = import.meta.env.VITE_API_BASE_URL?.trim()
const API_BASE_URL =
  !configuredApiUrl || configuredApiUrl === 'same-origin'
    ? ''
    : configuredApiUrl.replace(/\/$/, '')

export const USE_MOCK_API = import.meta.env.VITE_USE_MOCK_API === 'true'

export class ApiError extends Error {
  status: number
  constructor(message: string, status: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem('fitmind_auth_token')
  const headers = new Headers(options.headers)
  headers.set('Content-Type', 'application/json')
  if (token) {
    headers.set('Authorization', `Bearer ${token}`)
  }

  let response: Response
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers,
    })
  } catch {
    throw new ApiError(
      `Unable to reach the API server. Check VITE_API_BASE_URL and confirm the backend is deployed.`,
      0,
    )
  }

  if (!response.ok) {
    let message = `HTTP ${response.status}`
    try {
      const json = (await response.json()) as { detail?: string }
      if (json.detail) message = json.detail
    } catch {
      const text = await response.text().catch(() => '')
      if (text) message = text
    }
    throw new ApiError(message, response.status)
  }

  return (await response.json()) as T
}

export interface StreamCallbacks {
  onToken: (chunk: string, conversationId?: string) => void
  onDone?: () => void
  onError?: (err: Error) => void
}

/**
 * Real-time SSE streaming client for FastAPI `/api/agent/chat`.
 */
export async function streamAgentChat(
  payload: { conversationId?: string; message: string },
  callbacks: StreamCallbacks,
  signal?: AbortSignal,
): Promise<void> {
  try {
    const token = localStorage.getItem('fitmind_auth_token')
    const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.AGENT_CHAT}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({ ...payload, stream: true }),
      signal,
    })

    if (!response.ok || !response.body) {
      let detail = `Streaming failed with status ${response.status}`
      try {
        const json = (await response.json()) as { detail?: string }
        if (json.detail) detail = json.detail
      } catch {
        // ignore parse failure
      }
      throw new ApiError(detail, response.status)
    }

    const reader = response.body.getReader()
    const decoder = new TextDecoder()
    let buffer = ''

    while (true) {
      const { value, done } = await reader.read()
      if (done) break
      buffer += decoder.decode(value, { stream: true })
      const lines = buffer.split('\n')
      buffer = lines.pop() ?? ''

      for (const line of lines) {
        const trimmed = line.trim()
        if (!trimmed.startsWith('data:')) continue
        const data = trimmed.slice(5).trim()
        if (data === '[DONE]') {
          callbacks.onDone?.()
          return
        }
        try {
          const parsed = JSON.parse(data) as {
            delta?: string
            error?: string
            conversationId?: string
          }
          if (parsed.error) {
            throw new Error(parsed.error)
          }
          if (parsed.delta) {
            callbacks.onToken(parsed.delta, parsed.conversationId)
          }
        } catch (err) {
          if (err instanceof Error && err.message && !data.startsWith('{')) {
            callbacks.onToken(data)
          } else if (err instanceof Error && data.includes('"error"')) {
            throw err
          }
        }
      }
    }
    callbacks.onDone?.()
  } catch (err) {
    callbacks.onError?.(err instanceof Error ? err : new Error('Unknown streaming error'))
  }
}

export const backendApi = {
  health: () => request<{ status: string; geminiConfigured: boolean }>('/api/health'),
  register: (body: { name: string; email: string; password: string }) =>
    request<{ token: string; user: UserProfile }>(API_ENDPOINTS.AUTH_REGISTER, {
      method: 'POST',
      body: JSON.stringify(body),
    }),
  login: (body: { email: string; password: string }) =>
    request<{ token: string; user: UserProfile }>(API_ENDPOINTS.AUTH_LOGIN, {
      method: 'POST',
      body: JSON.stringify(body),
    }),
  getProfile: () => request<UserProfile>(API_ENDPOINTS.PROFILE),
  updateProfile: (profile: UserProfile) =>
    request<UserProfile>(API_ENDPOINTS.PROFILE, {
      method: 'PUT',
      body: JSON.stringify(profile),
    }),
  getConversations: () => request<Conversation[]>(API_ENDPOINTS.CONVERSATIONS),
  getNutritionSummary: () =>
    request<{ meals: MealItem[]; date: string }>(API_ENDPOINTS.NUTRITION_SUMMARY),
  addMeal: (meal: Omit<MealItem, 'id'>) =>
    request<MealItem>(API_ENDPOINTS.MEAL_PLANS, {
      method: 'POST',
      body: JSON.stringify(meal),
    }),
  toggleMeal: (mealId: string) =>
    request<{ id: string; logged: boolean }>(`${API_ENDPOINTS.MEAL_PLANS}/${mealId}/toggle`, {
      method: 'PATCH',
    }),
  getWorkoutCompletions: () =>
    request<Array<{ dayName: string; exerciseId: string; completed: boolean }>>(
      API_ENDPOINTS.WORKOUT_PLANS,
    ),
  toggleWorkoutExercise: (payload: {
    dayName: string
    exerciseId: string
    completed: boolean
  }) =>
    request<{ dayName: string; exerciseId: string; completed: boolean }>(
      `${API_ENDPOINTS.WORKOUT_PLANS}/toggle`,
      {
        method: 'POST',
        body: JSON.stringify(payload),
      },
    ),
  getProgress: () => request<ProgressEntry[]>(API_ENDPOINTS.PROGRESS),
}
