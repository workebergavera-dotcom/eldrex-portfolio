'use client'

import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Sun, Moon } from 'lucide-react'

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  if (!mounted) return null

  const isDark = theme === 'dark'

  return (
    <motion.button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.93 }}
      transition={{ type: 'spring', stiffness: 120, damping: 18 }}
      className="fixed top-4 right-4 z-50 w-9 h-9 flex items-center justify-center
                 rounded-xl backdrop-blur-sm
                 bg-white/80 border border-zinc-200/80 text-zinc-500
                 hover:text-zinc-700 hover:bg-white hover:border-zinc-300
                 dark:bg-zinc-900/80 dark:border-zinc-800/70 dark:text-zinc-400
                 dark:hover:text-zinc-200 dark:hover:bg-zinc-800
                 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]
                 transition-colors duration-200"
      aria-label="Toggle theme"
    >
      <motion.span
        key={isDark ? 'sun' : 'moon'}
        initial={{ opacity: 0, rotate: -30, scale: 0.7 }}
        animate={{ opacity: 1, rotate: 0, scale: 1 }}
        exit={{ opacity: 0, rotate: 30, scale: 0.7 }}
        transition={{ duration: 0.2 }}
      >
        {isDark ? (
          <Sun size={14} strokeWidth={1.5} />
        ) : (
          <Moon size={14} strokeWidth={1.5} />
        )}
      </motion.span>
    </motion.button>
  )
}
