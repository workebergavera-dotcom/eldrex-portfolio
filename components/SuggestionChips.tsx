'use client'

import { motion, AnimatePresence } from 'framer-motion'
import React from 'react'

const SUGGESTIONS = [
  'Show me your best projects',
  'What tools do you use?',
  'How can you help my business?',
  'Tell me about your certifications',
  "What's your background story?",
]

interface SuggestionChipsProps {
  onSelect: (text: string) => void
  visible: boolean
}

const SuggestionChips = React.memo(function SuggestionChips({
  onSelect,
  visible,
}: SuggestionChipsProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 6, transition: { duration: 0.18 } }}
          transition={{ duration: 0.32 }}
          className="flex flex-wrap gap-2 px-4 pb-3"
        >
          {SUGGESTIONS.map((text, i) => (
            <motion.button
              key={text}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.28,
                delay: i * 0.06,
                type: 'spring',
                stiffness: 120,
                damping: 20,
              }}
              onClick={() => onSelect(text)}
              whileHover={{ scale: 1.03, borderColor: 'rgba(45,212,191,0.5)' }}
              whileTap={{ scale: 0.97 }}
              className="px-3 py-1.5 text-xs rounded-full
                         text-zinc-500 bg-zinc-100 border border-zinc-200/70
                         hover:text-zinc-700 hover:bg-zinc-200/70
                         dark:text-zinc-400 dark:bg-zinc-800/60 dark:border-zinc-700/60
                         dark:hover:text-zinc-200 dark:hover:bg-zinc-700/60
                         shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]
                         transition-colors duration-150 cursor-pointer"
              style={{ willChange: 'transform' }}
            >
              {text}
            </motion.button>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  )
})

export default SuggestionChips
