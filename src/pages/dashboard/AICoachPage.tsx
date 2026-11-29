import {
  Bot,
  History,
  MessageSquarePlus,
  Send,
  Sparkles,
  User,
  X,
} from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { useApp } from '@/context/AppContext'
import { cn } from '@/lib/utils'
import { streamAgentChat, USE_MOCK_API } from '@/services/apiClient'
import { buildMockCoachReply } from '@/services/mockApi'
import type { AIResponseBlock, ChatMessage } from '@/types'

const SUGGESTED_PROMPTS = [
  'Calculate my daily protein.',
  'Create a vegetarian diet plan.',
  'How many calories should I consume?',
  'Build a beginner workout routine.',
]

function StructuredBlockRenderer({ block }: { block: AIResponseBlock }) {
  if (block.type === 'metric_grid') {
    return (
      <div className="mt-3 rounded-xl border border-emerald-200/70 bg-emerald-50/40 p-3.5">
        <p className="mb-2.5 text-xs font-semibold uppercase tracking-wide text-[#11382B]">
          {block.title}
        </p>
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {block.items.map((item) => (
            <div key={item.label} className="rounded-xl border border-stone-200/80 bg-white p-3">
              <p className="text-[11px] font-medium text-stone-500">{item.label}</p>
              <p className="mt-0.5 font-display text-lg font-bold text-[#11382B]">{item.value}</p>
              {item.subtext && <p className="text-[11px] text-emerald-700">{item.subtext}</p>}
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (block.type === 'food_list') {
    return (
      <div className="mt-3 rounded-xl border border-stone-200 bg-white p-3.5">
        <p className="mb-2.5 text-xs font-semibold uppercase tracking-wide text-[#11382B]">
          {block.title}
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-stone-100 text-stone-500">
                <th className="pb-2 font-medium">Food</th>
                <th className="pb-2 font-medium">Serving</th>
                <th className="pb-2 font-medium">Protein</th>
                <th className="pb-2 font-medium">Calories</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {block.foods.map((food) => (
                <tr key={food.name}>
                  <td className="py-2 font-medium text-[#1A202C]">{food.name}</td>
                  <td className="py-2 text-stone-500">{food.serving}</td>
                  <td className="py-2 font-semibold text-[#059669]">{food.protein}</td>
                  <td className="py-2 text-stone-600">{food.calories}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    )
  }

  if (block.type === 'meal_plan') {
    return (
      <div className="mt-3 rounded-xl border border-stone-200 bg-white p-3.5">
        <p className="mb-2.5 text-xs font-semibold uppercase tracking-wide text-[#11382B]">
          {block.title}
        </p>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {block.meals.map((m) => (
            <div key={m.slot} className="rounded-xl border border-stone-100 bg-[#FAF9F6] p-3">
              <span className="text-[11px] font-semibold text-[#059669]">{m.slot}</span>
              <p className="mt-0.5 text-xs font-semibold text-[#1A202C]">{m.name}</p>
              <p className="mt-1 text-[11px] text-stone-500">{m.macros}</p>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (block.type === 'workout_table') {
    return (
      <div className="mt-3 rounded-xl border border-stone-200 bg-white p-3.5">
        <p className="mb-2.5 text-xs font-semibold uppercase tracking-wide text-[#11382B]">
          {block.title}
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-stone-100 text-stone-500">
                <th className="pb-2 font-medium">Exercise</th>
                <th className="pb-2 font-medium">Sets × Reps</th>
                <th className="pb-2 font-medium">Rest</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {block.exercises.map((ex) => (
                <tr key={ex.name}>
                  <td className="py-2 font-medium text-[#1A202C]">{ex.name}</td>
                  <td className="py-2 text-[#059669] font-medium">{ex.setsReps}</td>
                  <td className="py-2 text-stone-500">{ex.rest}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    )
  }

  return (
    <div className="mt-3 rounded-xl border border-stone-200 bg-[#FAF9F6] p-3.5">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#11382B]">
        {block.title}
      </p>
      <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-stone-600">
        {block.points.map((pt) => (
          <li key={pt}>{pt}</li>
        ))}
      </ul>
    </div>
  )
}

export function AICoachPage() {
  const {
    profile,
    conversations,
    activeConversationId,
    setActiveConversationId,
    setConversations,
    createNewConversation,
    pendingCoachPrompt,
    setPendingCoachPrompt,
  } = useApp()

  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [historyOpen, setHistoryOpen] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement | null>(null)
  const textareaRef = useRef<HTMLTextAreaElement | null>(null)

  const activeConversation =
    conversations.find((c) => c.id === activeConversationId) ?? conversations[0]

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const deliverReply = useCallback(
    (prompt: string, conversationId: string) => {
      if (USE_MOCK_API) {
        window.setTimeout(() => {
          const reply = buildMockCoachReply(prompt, profile)
          setConversations((prev) =>
            prev.map((c) =>
              c.id === conversationId
                ? { ...c, updatedAt: 'Just now', messages: [...c.messages, reply] }
                : c,
            ),
          )
          setIsTyping(false)
        }, 650)
        return
      }

      const assistantMessageId = `assistant-${Date.now()}`
      const assistantMessage: ChatMessage = {
        id: assistantMessageId,
        role: 'assistant',
        content: '',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isStreaming: true,
      }
      setConversations((prev) =>
        prev.map((c) =>
          c.id === conversationId
            ? { ...c, updatedAt: 'Just now', messages: [...c.messages, assistantMessage] }
            : c,
        ),
      )

      void streamAgentChat(
        { conversationId, message: prompt },
        {
          onToken: (chunk) => {
            setConversations((prev) =>
              prev.map((c) =>
                c.id === conversationId
                  ? {
                      ...c,
                      messages: c.messages.map((message) =>
                        message.id === assistantMessageId
                          ? { ...message, content: message.content + chunk }
                          : message,
                      ),
                    }
                  : c,
              ),
            )
          },
          onDone: () => {
            setConversations((prev) =>
              prev.map((c) =>
                c.id === conversationId
                  ? {
                      ...c,
                      messages: c.messages.map((message) =>
                        message.id === assistantMessageId
                          ? {
                              ...message,
                              content: message.content || 'The AI returned an empty response.',
                              isStreaming: false,
                            }
                          : message,
                      ),
                    }
                  : c,
              ),
            )
            setIsTyping(false)
          },
          onError: (err) => {
            setConversations((prev) =>
              prev.map((c) =>
                c.id === conversationId
                  ? {
                      ...c,
                      messages: c.messages.map((message) =>
                        message.id === assistantMessageId
                          ? {
                              ...message,
                              content: `Unable to get an AI response: ${err.message}`,
                              isStreaming: false,
                            }
                          : message,
                      ),
                    }
                  : c,
              ),
            )
            setIsTyping(false)
          },
        },
      )
    },
    [profile, setConversations],
  )

  useEffect(() => {
    scrollToBottom()
  }, [activeConversation?.messages.length, isTyping])

  // Auto-resize textarea
  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`
  }, [input])

  const sendMessage = (textToSend: string) => {
    const trimmed = textToSend.trim()
    if (!trimmed || isTyping) return

    const targetConvId = activeConversation?.id ?? createNewConversation(trimmed.slice(0, 36))
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: now,
    }

    setConversations((prev) =>
      prev.map((c) =>
        c.id === targetConvId
          ? {
              ...c,
              title: c.messages.length === 0 ? trimmed.slice(0, 40) : c.title,
              updatedAt: 'Just now',
              messages: [...c.messages, userMsg],
            }
          : c,
      ),
    )
    setInput('')
    setIsTyping(true)
    deliverReply(trimmed, targetConvId)
  }

  // Handle prompt passed from Landing Page command-search
  useEffect(() => {
    if (pendingCoachPrompt) {
      const prompt = pendingCoachPrompt
      setPendingCoachPrompt(null)
      const newId = createNewConversation(prompt.slice(0, 36))
      setActiveConversationId(newId)
      const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      const userMsg: ChatMessage = {
        id: `user-${Date.now()}`,
        role: 'user',
        content: prompt,
        timestamp: now,
      }
      setConversations((prev) =>
        prev.map((c) => (c.id === newId ? { ...c, messages: [userMsg] } : c)),
      )
      setIsTyping(true)
      deliverReply(prompt, newId)
    }
  }, [
    pendingCoachPrompt,
    setPendingCoachPrompt,
    createNewConversation,
    setActiveConversationId,
    setConversations,
    deliverReply,
  ])

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage(input)
    }
  }

  return (
    <div className="mx-auto flex h-[calc(100vh-7.5rem)] max-w-7xl overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-sm">
      {/* Conversation History Sidebar */}
      <aside
        className={cn(
          'w-72 shrink-0 flex-col border-r border-stone-200/80 bg-[#FAF9F6]',
          historyOpen ? 'fixed inset-y-0 left-0 z-50 flex shadow-xl lg:static lg:shadow-none' : 'hidden lg:flex',
        )}
      >
        <div className="flex items-center justify-between border-b border-stone-200/80 p-3.5">
          <Button
            variant="primary"
            size="sm"
            className="w-full justify-start"
            onClick={() => {
              createNewConversation()
              setHistoryOpen(false)
            }}
          >
            <MessageSquarePlus className="h-4 w-4" />
            New Conversation
          </Button>
          <button
            type="button"
            onClick={() => setHistoryOpen(false)}
            className="ml-2 rounded-lg p-1.5 text-stone-500 hover:bg-stone-200 lg:hidden"
            aria-label="Close history"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-1 overflow-y-auto p-2.5">
          <p className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-stone-400">
            Conversations
          </p>
          {conversations.map((conv) => (
            <button
              key={conv.id}
              type="button"
              onClick={() => {
                setActiveConversationId(conv.id)
                setHistoryOpen(false)
              }}
              className={cn(
                'w-full cursor-pointer rounded-xl px-3 py-2.5 text-left transition-colors',
                conv.id === activeConversation?.id
                  ? 'bg-emerald-50 text-[#11382B] ring-1 ring-emerald-200'
                  : 'text-stone-600 hover:bg-stone-100',
              )}
            >
              <p className="truncate text-xs font-semibold">{conv.title}</p>
              <p className="mt-0.5 text-[11px] text-stone-400">{conv.updatedAt}</p>
            </button>
          ))}
        </div>

        <div className="border-t border-stone-200/80 p-3 text-[11px] text-stone-500">
          {USE_MOCK_API
            ? 'Demo responses use local sample data.'
            : 'Live AI responses stream through the backend at /api/agent/chat.'}
        </div>
      </aside>

      {/* Chat Workspace */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Chat Header */}
        <div className="flex items-center justify-between border-b border-stone-200/80 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setHistoryOpen(true)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-stone-200 text-stone-600 lg:hidden"
              aria-label="Open conversation history"
            >
              <History className="h-4 w-4" />
            </button>
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#11382B] text-[#A3E635]">
              <Bot className="h-4 w-4" />
            </div>
            <div>
              <h1 className="font-display text-sm font-bold text-[#11382B] sm:text-base">
                FitMind AI Coach
              </h1>
              <p className="text-[11px] text-stone-500">
                Profile-aware · {profile.dietaryPreference} · {profile.fitnessGoal}
              </p>
            </div>
          </div>

          <Badge variant="emerald" className="hidden sm:inline-flex">
            <Sparkles className="h-3 w-3" />
            {USE_MOCK_API ? 'Sample AI Responses' : 'Live AI Streaming'}
          </Badge>
        </div>

        {/* Messages Feed */}
        <div className="flex-1 space-y-5 overflow-y-auto p-4 sm:p-6">
          {activeConversation?.messages.length === 0 ? (
            <div className="mx-auto flex h-full max-w-xl flex-col items-center justify-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-[#059669]">
                <Bot className="h-6 w-6" />
              </div>
              <h2 className="mt-4 font-display text-xl font-bold text-[#11382B]">
                Ask your AI Nutrition &amp; Fitness Coach
              </h2>
              <p className="mt-1.5 text-sm text-stone-500">
                Get structured calorie estimates, meal ideas, and workout plans tailored to your
                profile.
              </p>
              <div className="mt-6 grid w-full gap-2 sm:grid-cols-2">
                {SUGGESTED_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className="cursor-pointer rounded-xl border border-stone-200 bg-[#FAF9F6] px-3.5 py-2.5 text-left text-xs font-medium text-stone-700 transition-colors hover:border-emerald-300 hover:bg-emerald-50/60"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            activeConversation?.messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  'flex gap-3',
                  msg.role === 'user' ? 'justify-end' : 'justify-start',
                )}
              >
                {msg.role === 'assistant' && (
                  <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#11382B] text-[#A3E635]">
                    <Bot className="h-4 w-4" />
                  </div>
                )}

                <div
                  className={cn(
                    'max-w-3xl rounded-2xl px-4 py-3 text-sm leading-relaxed',
                    msg.role === 'user'
                      ? 'bg-[#11382B] text-white'
                      : 'w-full border border-stone-200/80 bg-[#FAF9F6] text-[#1A202C]',
                  )}
                >
                  <p>{msg.content}</p>
                  {msg.blocks?.map((block, idx) => (
                    <StructuredBlockRenderer key={`${msg.id}-b-${idx}`} block={block} />
                  ))}
                  <p
                    className={cn(
                      'mt-2 text-[10px]',
                      msg.role === 'user' ? 'text-emerald-200/80' : 'text-stone-400',
                    )}
                  >
                    {msg.timestamp}
                  </p>
                </div>

                {msg.role === 'user' && (
                  <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-[#11382B]">
                    <User className="h-4 w-4" />
                  </div>
                )}
              </div>
            ))
          )}

          {isTyping && (
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#11382B] text-[#A3E635]">
                <Bot className="h-4 w-4" />
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-2xl border border-stone-200 bg-[#FAF9F6] px-4 py-3">
                <span className="h-2 w-2 animate-bounce rounded-full bg-[#059669] [animation-delay:-0.3s]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-[#059669] [animation-delay:-0.15s]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-[#059669]" />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Composer */}
        <div className="border-t border-stone-200/80 bg-white p-3 sm:p-4">
          <div className="mb-2 flex flex-wrap gap-1.5">
            {SUGGESTED_PROMPTS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => sendMessage(p)}
                className="cursor-pointer rounded-full border border-stone-200 bg-[#FAF9F6] px-2.5 py-1 text-[11px] font-medium text-stone-600 hover:border-emerald-300 hover:text-[#11382B]"
              >
                {p}
              </button>
            ))}
          </div>

          <div className="flex items-end gap-2 rounded-2xl border border-stone-200 bg-[#FAF9F6] p-2 focus-within:border-[#059669] focus-within:ring-2 focus-within:ring-emerald-500/15">
            <textarea
              ref={textareaRef}
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask FitMind AI about protein, calories, meals, or workouts... (Enter to send)"
              className="max-h-40 flex-1 resize-none bg-transparent px-2 py-1.5 text-sm text-[#1A202C] placeholder:text-stone-400 focus:outline-none"
            />
            <Button
              type="button"
              size="sm"
              disabled={!input.trim() || isTyping}
              onClick={() => sendMessage(input)}
              className="h-9 shrink-0 rounded-xl px-3"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
