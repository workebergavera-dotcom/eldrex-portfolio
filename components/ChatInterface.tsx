'use client'

import { useChat } from '@ai-sdk/react'
import { DefaultChatTransport } from 'ai'
import React, { useEffect, useRef, useMemo, useCallback, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SendHorizontal, Mail, CalendarDays, Zap } from 'lucide-react'
import Avatar, { AvatarState } from './Avatar'
import MessageBubble from './MessageBubble'
import SuggestionChips from './SuggestionChips'
import ProjectCards from './ProjectCards'

// Keywords that trigger the inline project gallery
const PROJECT_KEYWORDS = [
  'project', 'projects', 'portfolio', 'work', 'built', 'build',
  'show me', 'case study', 'example', 'what have you', 'showcase',
]

// ── Skill badges data ────────────────────────────────────────────────
const SKILLS = [
  'GoHighLevel',
  'n8n',
  'Make',
  'Zapier',
  'AI Agents',
  'REST APIs',
  'CRM Arch',
  'Webhooks',
]

// ── Left panel identity ──────────────────────────────────────────────
function LeftPanel({ avatarState }: { avatarState: AvatarState }) {
  return (
    <div
      className="
        flex flex-col items-center justify-between
        md:w-[38%] w-full md:h-[100dvh] h-auto
        md:border-r border-b md:border-b-0 border-zinc-200/70 dark:border-zinc-800/40
        px-6 md:px-10 py-6 md:py-12
        flex-shrink-0
      "
    >
      {/* Top section */}
      <div className="flex flex-col items-center text-center w-full">
        {/* Mobile: horizontal layout */}
        <div className="md:hidden flex items-center gap-4 w-full">
          <div className="flex-shrink-0">
            <Avatar state={avatarState} size={72} />
          </div>
          <div className="text-left">
            <h1 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 leading-none">
              Eldrex Bergavera
            </h1>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-tight">
              GHL Certified Admin
              <br />
              Automation &amp; AI Systems Architect
            </p>
            <div className="flex items-center gap-1.5 mt-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-400" />
              </span>
              <span className="text-xs text-teal-400 font-medium">Available for projects</span>
            </div>
          </div>
        </div>

        {/* Desktop: vertical layout */}
        <div className="hidden md:flex md:flex-col md:items-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, type: 'spring', stiffness: 80, damping: 16 }}
          >
            <Avatar state={avatarState} size={156} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="mt-8 text-center"
          >
            <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 leading-none">
              Eldrex Bergavera
            </h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-2 leading-snug max-w-[200px]">
              GHL Certified Admin
              <br />
              Automation &amp; AI Systems Architect
            </p>

            {/* Status */}
            <div className="flex items-center justify-center gap-2 mt-4">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-400" />
              </span>
              <span className="text-xs text-teal-400 font-medium tracking-wide">
                Available for projects
              </span>
            </div>
          </motion.div>

          {/* Skill badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="flex flex-wrap gap-1.5 justify-center mt-6 max-w-[220px]"
          >
            {SKILLS.map((skill, i) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, delay: 0.35 + i * 0.04 }}
                className="px-2 py-0.5 text-xs text-zinc-500 dark:text-zinc-400
                           bg-zinc-100 dark:bg-zinc-800/60
                           border border-zinc-200/70 dark:border-zinc-700/50 rounded-full
                           shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
              >
                {skill}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom CTA links — desktop only */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.5 }}
        className="hidden md:flex flex-col gap-2 w-full mt-8"
      >
        <a
          href="https://link.builtbyel.com/widget/booking/C6lKEP4A2CgqJ4VB3rw0"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl
                     bg-teal-400/[0.08] border border-teal-400/20 text-teal-400
                     hover:bg-teal-400/[0.14] hover:border-teal-400/35
                     shadow-[inset_0_1px_0_rgba(45,212,191,0.08)]
                     transition-all duration-200 group"
        >
          <CalendarDays size={14} strokeWidth={1.5} className="flex-shrink-0" />
          <span className="text-xs font-medium">Book a free strategy call</span>
        </a>
        <a
          href="mailto:work.ebergavera@gmail.com"
          className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl
                     bg-zinc-100/60 border border-zinc-200/60 text-zinc-500
                     hover:bg-zinc-200/60 hover:text-zinc-700
                     dark:bg-zinc-800/40 dark:border-zinc-700/40 dark:text-zinc-400
                     dark:hover:bg-zinc-700/40 dark:hover:text-zinc-200
                     shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]
                     transition-all duration-200"
        >
          <Mail size={14} strokeWidth={1.5} className="flex-shrink-0" />
          <span className="text-xs">work.ebergavera@gmail.com</span>
        </a>
      </motion.div>
    </div>
  )
}

// ── Empty / welcome state ────────────────────────────────────────────
function WelcomeState() {
  return (
    <motion.div
      key="welcome"
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4, transition: { duration: 0.18 } }}
      transition={{ duration: 0.38 }}
      className="flex flex-col items-start justify-end h-full pb-2 px-4"
    >
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-2">
          <Zap size={14} strokeWidth={1.5} className="text-teal-400" />
          <span className="text-xs text-teal-400 font-medium tracking-wide uppercase">
            AI Portfolio
          </span>
        </div>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-[420px]">
          Ask me anything — projects, skills, how automation can transform your
          business, or how we can collaborate.
        </p>
      </div>
    </motion.div>
  )
}

// ── Typing indicator bubble ──────────────────────────────────────────
function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="flex justify-start mb-3 px-0"
    >
      <div
        className="bg-zinc-100 border border-zinc-200/60 rounded-2xl rounded-tl-sm
                   dark:bg-zinc-900/80 dark:border-zinc-800/60
                   px-4 py-3 flex gap-1 items-center
                   shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
      >
        {[0, 0.15, 0.3].map((delay, i) => (
          <motion.span
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-zinc-400 dark:bg-zinc-500 block"
            animate={{ scale: [0.6, 1, 0.6], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1, repeat: Infinity, delay }}
          />
        ))}
      </div>
    </motion.div>
  )
}

// ── Main ChatInterface ───────────────────────────────────────────────
export default function ChatInterface() {
  // AI SDK v6: useChat no longer provides input/handleInputChange/handleSubmit/isLoading
  // Use status ('idle'|'submitted'|'streaming'|'error') and manage input ourselves
  const { messages, sendMessage, status, error } = useChat({
    transport: new DefaultChatTransport({ api: '/api/chat' }),
  })

  const isLoading = status === 'submitted' || status === 'streaming'
  const [input, setInput] = useState('')

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const [inputRows, setInputRows] = useState(1)

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, status])

  // Focus input on mount
  useEffect(() => {
    textareaRef.current?.focus()
  }, [])

  // Helper: extract plain text from v6 UIMessage parts
  const getMessageText = useCallback((msg: (typeof messages)[0]) => {
    if (!msg.parts?.length) return ''
    return msg.parts
      .filter((p): p is { type: 'text'; text: string } => p.type === 'text')
      .map(p => p.text)
      .join('')
  }, [])

  // Derive avatar state from status
  const avatarState: AvatarState = useMemo(() => {
    if (!isLoading) return 'idle'
    const last = messages[messages.length - 1]
    if (last?.role === 'assistant' && getMessageText(last).length > 0) return 'talking'
    return 'thinking'
  }, [isLoading, messages, getMessageText])

  const hasMessages = messages.length > 0

  // Submit helper — shared by form submit and Enter key
  const submitMessage = useCallback(() => {
    if (!input.trim() || isLoading) return
    sendMessage({ text: input })
    setInput('')
    setInputRows(1)
    if (textareaRef.current) textareaRef.current.style.height = 'auto'
  }, [input, isLoading, sendMessage])

  // Handle textarea auto-resize
  const handleTextareaChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setInput(e.target.value)
      const lines = e.target.value.split('\n').length
      setInputRows(Math.min(lines, 4))
    },
    []
  )

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault()
        submitMessage()
      }
    },
    [submitMessage]
  )

  const handleChipSelect = useCallback(
    (text: string) => {
      sendMessage({ text })
    },
    [sendMessage]
  )

  const handleFormSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault()
      submitMessage()
    },
    [submitMessage]
  )

  // Detect streaming message (last assistant message while streaming)
  const streamingMessageId = useMemo(() => {
    if (status !== 'streaming') return null
    const last = messages[messages.length - 1]
    return last?.role === 'assistant' ? last.id : null
  }, [status, messages])

  // Show typing indicator only when waiting for first token
  const showTypingIndicator = useMemo(() => {
    if (!isLoading) return false
    const last = messages[messages.length - 1]
    return !last || last.role === 'user'
  }, [isLoading, messages])

  // Set of assistant message IDs that should be followed by project cards
  const projectCardAfterIds = useMemo(() => {
    const ids = new Set<string>()
    for (let i = 0; i < messages.length; i++) {
      const msg = messages[i]
      if (msg.role !== 'user') continue
      const text = getMessageText(msg).toLowerCase()
      if (!PROJECT_KEYWORDS.some(kw => text.includes(kw))) continue
      // Find the next assistant reply
      const next = messages[i + 1]
      if (next?.role === 'assistant') ids.add(next.id)
    }
    return ids
  }, [messages, getMessageText])

  return (
    <div className="flex flex-col md:flex-row h-[100dvh] max-w-[1400px] mx-auto w-full">
      {/* ── Left identity panel ── */}
      <LeftPanel avatarState={avatarState} />

      {/* ── Right chat panel ── */}
      <div className="flex flex-col flex-1 min-h-0 min-w-0">
        {/* Messages scroll area */}
        <div className="flex-1 overflow-y-auto min-h-0 px-4 md:px-6 pt-2">
          <AnimatePresence mode="wait">
            {!hasMessages && <WelcomeState key="welcome" />}
          </AnimatePresence>

          {hasMessages && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25 }}
              className="pt-2"
            >
              <AnimatePresence initial={false}>
                {messages.map((msg, i) => {
                  const text = getMessageText(msg)
                  if (!text) return null
                  const showCards =
                    msg.role === 'assistant' &&
                    projectCardAfterIds.has(msg.id) &&
                    msg.id !== streamingMessageId
                  return (
                    <React.Fragment key={msg.id}>
                      <MessageBubble
                        role={msg.role as 'user' | 'assistant'}
                        content={text}
                        isStreaming={msg.id === streamingMessageId}
                        index={i}
                      />
                      {showCards && <ProjectCards />}
                    </React.Fragment>
                  )
                })}
              </AnimatePresence>

              <AnimatePresence>
                {showTypingIndicator && <TypingIndicator key="typing" />}
              </AnimatePresence>
            </motion.div>
          )}

          {/* Error state */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mx-2 mb-3 px-4 py-2.5 rounded-xl bg-rose-500/[0.08] border border-rose-500/25
                           text-rose-400 text-xs leading-relaxed"
              >
                Something went wrong. Check your API key in <code className="font-mono">.env</code> and try again.
              </motion.div>
            )}
          </AnimatePresence>

          <div ref={messagesEndRef} />
        </div>

        {/* Suggestion chips + input bar */}
        <div className="flex-shrink-0 border-t border-zinc-200/60 dark:border-zinc-800/40 pb-4">
          <SuggestionChips onSelect={handleChipSelect} visible={!hasMessages && !isLoading} />

          {/* Input form */}
          <form ref={formRef} onSubmit={handleFormSubmit} className="px-4 md:px-6 pt-3">
            <div
              className="flex items-end gap-2
                         bg-white/90 border border-zinc-200/80 rounded-2xl
                         focus-within:border-zinc-300/90
                         dark:bg-zinc-900/70 dark:border-zinc-800/70
                         dark:focus-within:border-zinc-700/80
                         px-4 py-3
                         shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]
                         transition-colors duration-200"
            >
              <textarea
                ref={textareaRef}
                value={input}
                onChange={handleTextareaChange}
                onKeyDown={handleKeyDown}
                rows={inputRows}
                placeholder="Ask me anything..."
                disabled={isLoading}
                className="flex-1 bg-transparent text-sm
                           text-zinc-800 placeholder:text-zinc-400
                           dark:text-zinc-200 dark:placeholder:text-zinc-600
                           resize-none outline-none leading-relaxed
                           disabled:opacity-50 min-w-0"
                style={{ maxHeight: '96px' }}
              />
              <motion.button
                type="submit"
                disabled={!input.trim() || isLoading}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-xl
                           bg-teal-400 text-zinc-900
                           disabled:opacity-30 disabled:cursor-not-allowed
                           hover:bg-teal-300
                           shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]
                           transition-colors duration-150"
                aria-label="Send message"
              >
                <SendHorizontal size={14} strokeWidth={2} />
              </motion.button>
            </div>
            <p className="text-[10px] text-zinc-400 dark:text-zinc-700 mt-2 px-1">
              Press Enter to send &nbsp;&middot;&nbsp; Shift+Enter for new line
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}
