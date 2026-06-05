'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight, TrendingUp } from 'lucide-react'

const projects = [
  {
    title: 'NexusPay',
    category: 'Fintech Platform',
    description:
      'End-to-end payment infrastructure processing $2B+ annually with real-time analytics and fraud detection.',
    tags: ['React', 'Node.js', 'AWS', 'PostgreSQL'],
    metric: '2B+ transactions',
  },
  {
    title: 'Meridian Health',
    category: 'Healthcare SaaS',
    description:
      'HIPAA-compliant patient management platform serving 500+ clinics with telehealth integration.',
    tags: ['Next.js', 'Python', 'GCP', 'FHIR'],
    metric: '500+ clinics',
  },
  {
    title: 'Velocity AI',
    category: 'AI/ML Platform',
    description:
      'Enterprise machine learning platform enabling non-technical teams to build and deploy predictive models.',
    tags: ['Python', 'TensorFlow', 'Kubernetes', 'React'],
    metric: '40% faster deployment',
  },
  {
    title: 'Atlas Logistics',
    category: 'Supply Chain',
    description:
      'Real-time fleet management and route optimization system reducing operational costs by 35%.',
    tags: ['React Native', 'Go', 'Azure', 'IoT'],
    metric: '35% cost reduction',
  },
  {
    title: 'Prism Analytics',
    category: 'Data Platform',
    description:
      'Business intelligence dashboard aggregating 50+ data sources for Fortune 100 executive decision-making.',
    tags: ['TypeScript', 'D3.js', 'Snowflake', 'dbt'],
    metric: '50+ integrations',
  },
  {
    title: 'Onward Education',
    category: 'EdTech',
    description:
      'Adaptive learning platform personalizing curriculum for 2M+ students across 30 countries.',
    tags: ['Next.js', 'Python', 'Redis', 'WebRTC'],
    metric: '2M+ students',
  },
]

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-16 lg:py-20 border-y border-border/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mb-10 lg:mb-12"
        >
          <p className="text-xs font-medium text-primary uppercase tracking-[0.2em] mb-4">
            Selected Work
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-tight">
            Products we have built speak for themselves
          </h2>
          <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
            A curated selection of enterprise-grade projects delivered across
            fintech, healthcare, AI, and logistics verticals.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {projects.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group relative flex flex-col bg-card/60 backdrop-blur-sm border border-border/40 rounded-2xl overflow-hidden hover:border-primary/30 hover:bg-card/90 hover:-translate-y-1 transition-all duration-500 hover:shadow-xl hover:shadow-primary/[0.06] cursor-pointer"
            >
              {/* Hover glow */}
              <div className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-primary/[0.04] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Top accent */}
              <div className="h-[3px] bg-gradient-to-r from-primary/30 via-primary to-secondary/40 group-hover:from-primary/50 group-hover:via-primary group-hover:to-secondary/60 transition-all duration-500" />

              <div className="relative flex flex-1 flex-col p-6 lg:p-7">
                {/* Header */}
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="min-w-0 flex-1">
                    <span className="inline-flex items-center rounded-full border border-primary/15 bg-primary/[0.06] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary">
                      {project.category}
                    </span>
                    <h3 className="mt-3 text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </h3>
                  </div>
                  <div className="flex-shrink-0 flex h-9 w-9 items-center justify-center rounded-full border border-border/50 bg-background/80 text-muted-foreground group-hover:border-primary/30 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    <ArrowUpRight
                      size={15}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 mb-6">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-primary/10 bg-primary/[0.04] px-2.5 py-1 text-[11px] font-medium text-primary/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Metric */}
                <div className="mt-auto flex items-center gap-3 rounded-xl border border-border/30 bg-muted/30 px-4 py-3 group-hover:border-primary/15 group-hover:bg-primary/[0.04] transition-all duration-500">
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 group-hover:bg-primary/15 transition-colors duration-500">
                    <TrendingUp
                      size={14}
                      className="text-primary"
                      strokeWidth={2}
                    />
                  </div>
                  <span className="text-sm font-semibold text-foreground">
                    {project.metric}
                  </span>
                </div>
              </div>

              {/* Corner accent on hover */}
              <div className="pointer-events-none absolute top-0 right-0 h-16 w-16 overflow-hidden rounded-tr-2xl">
                <div className="absolute top-0 right-0 h-[1px] w-10 origin-right scale-x-0 bg-primary/40 transition-transform duration-500 group-hover:scale-x-100" />
                <div className="absolute top-0 right-0 h-10 w-[1px] origin-top scale-y-0 bg-primary/40 transition-transform duration-500 group-hover:scale-y-100" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
