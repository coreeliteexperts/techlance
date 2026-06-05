'use client'

import { motion } from 'framer-motion'
import {
  Search,
  Target,
  PenTool,
  Code2,
  Rocket,
  TrendingUp,
} from 'lucide-react'

const steps = [
  {
    number: '01',
    title: 'Discovery',
    description:
      'Deep-dive into your business context, user needs, and technical landscape to define clear project parameters.',
    icon: Search,
  },
  {
    number: '02',
    title: 'Strategy',
    description:
      'Craft a comprehensive technical strategy and product roadmap aligned with your business objectives.',
    icon: Target,
  },
  {
    number: '03',
    title: 'Design',
    description:
      'Create intuitive interfaces and design systems grounded in user research and brand alignment.',
    icon: PenTool,
  },
  {
    number: '04',
    title: 'Development',
    description:
      'Build with precision using modern engineering practices, continuous integration, and rigorous code review.',
    icon: Code2,
  },
  {
    number: '05',
    title: 'Deployment',
    description:
      'Launch with confidence through automated testing, staged rollouts, and real-time monitoring systems.',
    icon: Rocket,
  },
  {
    number: '06',
    title: 'Growth',
    description:
      'Iterate, optimize, and scale your product with data-driven insights and ongoing technical support.',
    icon: TrendingUp,
  },
]

export default function Process() {
  return (
    <section id="process" className="py-16 lg:py-20">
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
            Our Process
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-tight">
            A proven methodology for building products that matter
          </h2>
          <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
            Six disciplined phases that transform ambitious ideas into production-ready
            digital products, consistently and predictably.
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group relative"
            >
              <div className="relative bg-card/60 backdrop-blur-sm border border-border/40 rounded-xl p-7 lg:p-8 h-full hover:border-primary/20 transition-all duration-500">
                {/* Step number */}
                <span className="absolute top-7 right-7 text-4xl font-bold text-primary/[0.06] group-hover:text-primary/[0.1] transition-colors duration-500 select-none">
                  {step.number}
                </span>

                <div className="relative">
                  <div className="w-11 h-11 rounded-lg bg-primary/[0.06] border border-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/10 transition-all duration-500">
                    <step.icon
                      size={20}
                      className="text-primary/70 group-hover:text-primary transition-colors duration-500"
                      strokeWidth={1.5}
                    />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
