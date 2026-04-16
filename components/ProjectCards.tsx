'use client'

import { motion } from 'framer-motion'
import React from 'react'

interface Project {
  slug: string
  title: string
  description: string
  image: string
  stack: string[]
  metrics: string[]
}

const PROJECTS: Project[] = [
  {
    slug: 'aircall-ghl',
    title: 'Aircall → GHL Webhook Bridge',
    description:
      'Real-time call data pipeline from Aircall into GoHighLevel via webhooks — contacts auto-created, call outcomes logged, and follow-up sequences triggered on hang-up.',
    image: '/project-images/aircall-to-ghl.png',
    stack: ['GoHighLevel', 'Webhooks', 'REST API'],
    metrics: ['Real-time sync', 'Zero manual entry', 'Auto follow-ups'],
  },
  {
    slug: 'asana-xero-ai',
    title: 'Asana + Xero + AI Integration',
    description:
      'Unified automation layer connecting project management with accounting — invoices generated from completed Asana tasks, AI classifies line items, and approval flows run end-to-end.',
    image: '/project-images/asana-xero-ai.png',
    stack: ['Asana', 'Xero', 'Make', 'AI'],
    metrics: ['3 systems unified', 'AI classification', '100% auto-invoiced'],
  },
  {
    slug: 'content-repurposing',
    title: 'Automated Content Repurposing',
    description:
      'Long-form content ingested once and repurposed into platform-native formats — tweets, LinkedIn posts, email newsletters, and short-form scripts — all scheduled and published automatically.',
    image: '/project-images/content-repurposing.png',
    stack: ['Zapier', 'OpenAI', 'Buffer'],
    metrics: ['25+ hrs saved/week', 'Multi-platform', '100% automated'],
  },
  {
    slug: 'youtube-reels',
    title: 'YouTube & Reels Video Generator',
    description:
      'End-to-end video production pipeline — AI scriptwriting, automated voiceover, b-roll assembly, captions, and direct publish to YouTube and Instagram Reels without touching an editor.',
    image: '/project-images/youtube-reels-generator.png',
    stack: ['n8n', 'OpenAI', 'Runway', 'API'],
    metrics: ['AI scriptwriting', '0 manual editing', 'Auto-published'],
  },
]

// ── Single project card ──────────────────────────────────────────────
const ProjectCard = React.memo(function ProjectCard({
  project,
  index,
}: {
  project: Project
  index: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.38,
        delay: index * 0.07,
        type: 'spring',
        stiffness: 90,
        damping: 18,
      }}
      className="flex flex-col rounded-2xl overflow-hidden
                 bg-white border border-zinc-200/70
                 dark:bg-zinc-900/70 dark:border-zinc-800/60
                 shadow-[0_2px_12px_rgba(0,0,0,0.06)]
                 dark:shadow-[0_2px_12px_rgba(0,0,0,0.3)]
                 group"
    >
      {/* Screenshot */}
      <div className="relative overflow-hidden bg-zinc-100 dark:bg-zinc-800/60" style={{ aspectRatio: '16/9' }}>
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover object-top
                     transition-transform duration-500 ease-out
                     group-hover:scale-[1.03]"
          draggable={false}
        />
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />

        {/* Stack badges on top of image */}
        <div className="absolute bottom-2 left-2 flex flex-wrap gap-1">
          {project.stack.map(tag => (
            <span
              key={tag}
              className="px-2 py-0.5 text-[10px] font-medium rounded-full
                         bg-black/50 text-white/90 backdrop-blur-sm
                         border border-white/10"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-2.5 p-3.5">
        <h3 className="text-sm font-semibold leading-snug
                       text-zinc-900 dark:text-zinc-50">
          {project.title}
        </h3>

        <p className="text-xs leading-relaxed
                      text-zinc-500 dark:text-zinc-400 line-clamp-3">
          {project.description}
        </p>

        {/* Metric badges */}
        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {project.metrics.map(metric => (
            <span
              key={metric}
              className="px-2 py-0.5 text-[10px] font-medium rounded-full
                         bg-teal-400/10 border border-teal-400/25 text-teal-600
                         dark:bg-teal-400/[0.08] dark:border-teal-400/20 dark:text-teal-400"
            >
              {metric}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
})

// ── Public ProjectCards grid ─────────────────────────────────────────
const ProjectCards = React.memo(function ProjectCards() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="w-full mt-1 mb-3"
    >
      <div className="grid grid-cols-2 gap-2.5">
        {PROJECTS.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
      </div>
    </motion.div>
  )
})

export default ProjectCards
