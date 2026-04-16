'use client'

import { motion } from 'framer-motion'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import React from 'react'

interface MessageBubbleProps {
  role: 'user' | 'assistant'
  content: string
  isStreaming?: boolean
  index: number
}

// Streaming cursor blink
const StreamingCursor = React.memo(function StreamingCursor() {
  return (
    <motion.span
      className="inline-block w-0.5 h-3.5 bg-teal-400 ml-0.5 align-text-bottom rounded-sm"
      animate={{ opacity: [1, 0] }}
      transition={{ duration: 0.55, repeat: Infinity, ease: 'linear' }}
    />
  )
})

const MessageBubble = React.memo(function MessageBubble({
  role,
  content,
  isStreaming = false,
  index,
}: MessageBubbleProps) {
  const isAssistant = role === 'assistant'

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.32,
        delay: index === 0 ? 0 : 0.04,
        type: 'spring',
        stiffness: 100,
        damping: 20,
      }}
      className={`flex w-full ${isAssistant ? 'justify-start' : 'justify-end'} mb-3`}
    >
      <div
        className={`
          max-w-[85%] md:max-w-[78%] rounded-2xl px-4 py-3 text-sm
          ${
            isAssistant
              ? `bg-zinc-100 border border-zinc-200/60 text-zinc-600
                 dark:bg-zinc-900/80 dark:border-zinc-800/60 dark:text-zinc-300
                 rounded-tl-sm
                 shadow-[inset_0_1px_0_rgba(255,255,255,0.04),inset_0_0_0_1px_rgba(45,212,191,0.04)]`
              : `bg-zinc-800 text-zinc-50
                 dark:bg-zinc-800/90 dark:text-zinc-100
                 rounded-tr-sm
                 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]`
          }
        `}
      >
        {isAssistant ? (
          <div className="prose-chat">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                p: ({ children }) => (
                  <p className="leading-relaxed mb-2 last:mb-0 text-zinc-600 dark:text-zinc-300">{children}</p>
                ),
                strong: ({ children }) => (
                  <strong className="font-semibold text-zinc-900 dark:text-zinc-100">{children}</strong>
                ),
                em: ({ children }) => (
                  <em className="italic text-zinc-500 dark:text-zinc-300">{children}</em>
                ),
                h1: ({ children }) => (
                  <h1 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 mt-3 mb-1">{children}</h1>
                ),
                h2: ({ children }) => (
                  <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mt-2.5 mb-1">{children}</h2>
                ),
                h3: ({ children }) => (
                  <h3 className="text-sm font-semibold text-zinc-700 dark:text-zinc-200 mt-2 mb-0.5">{children}</h3>
                ),
                ul: ({ children }) => (
                  <ul className="list-disc pl-4 space-y-0.5 my-1.5 text-zinc-600 dark:text-zinc-300">{children}</ul>
                ),
                ol: ({ children }) => (
                  <ol className="list-decimal pl-4 space-y-0.5 my-1.5 text-zinc-600 dark:text-zinc-300">{children}</ol>
                ),
                li: ({ children }) => (
                  <li className="leading-relaxed">{children}</li>
                ),
                a: ({ href, children }) => (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal-400 underline underline-offset-2
                               decoration-teal-400/30 hover:decoration-teal-400
                               transition-colors duration-150"
                  >
                    {children}
                  </a>
                ),
                code: ({ children, className }) => {
                  const isBlock = !!className
                  return isBlock ? (
                    <code className="text-zinc-400 font-mono text-xs">{children}</code>
                  ) : (
                    <code
                      className="bg-teal-400/10 border border-teal-400/20 rounded
                                 px-1.5 py-0.5 text-xs font-mono text-teal-400"
                    >
                      {children}
                    </code>
                  )
                },
                pre: ({ children }) => (
                  <pre
                    className="bg-zinc-100 border border-zinc-200 rounded-lg
                               dark:bg-zinc-950 dark:border-zinc-800
                               p-3 overflow-x-auto my-2 text-xs font-mono"
                  >
                    {children}
                  </pre>
                ),
                blockquote: ({ children }) => (
                  <blockquote
                    className="border-l-2 border-teal-400/35 pl-3 my-1.5
                               text-zinc-500 dark:text-zinc-400 italic text-xs"
                  >
                    {children}
                  </blockquote>
                ),
              }}
            >
              {content}
            </ReactMarkdown>
            {isStreaming && <StreamingCursor />}
          </div>
        ) : (
          <p className="leading-relaxed whitespace-pre-wrap">{content}</p>
        )}
      </div>
    </motion.div>
  )
})

export default MessageBubble
