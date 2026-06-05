'use client'

import { motion } from 'framer-motion'
import {
  Cloud,
  Globe,
  Code2,
  Palette,
  Figma,
  TrendingUp,
  Calculator,
  Video,
  BrainCircuit,
} from 'lucide-react'

const services = [
  {
    title: 'DevOps & Cloud Engineering',
    description:
      'Infrastructure automation, CI/CD pipelines, and cloud-native architectures built for scale and resilience.',
    icon: Cloud,
  },
  {
    title: 'Web and Mobile App Development',
    description:
      'High-performance web and native mobile applications built with modern frameworks, optimized for speed, security, and user engagement.',
    icon: Globe,
  },
  {
    title: 'Software Development',
    description:
      'Custom enterprise software solutions that streamline operations and drive business efficiency at scale.',
    icon: Code2,
  },
  {
    title: 'Graphic Designing',
    description:
      'Visual identities and design systems that communicate brand values with clarity and sophistication.',
    icon: Palette,
  },
  {
    title: 'UI/UX Designing',
    description:
      'Research-driven interface design that transforms complex workflows into intuitive, delightful experiences.',
    icon: Figma,
  },
  {
    title: 'Digital Marketing',
    description:
      'Data-driven marketing strategies that amplify reach, generate qualified leads, and accelerate growth.',
    icon: TrendingUp,
  },
  {
    title: 'Accounting & Bookkeeping',
    description:
      'Financial management and bookkeeping solutions that provide clarity, compliance, and confidence.',
    icon: Calculator,
  },
  {
    title: 'Video Editing',
    description:
      'Professional video production and post-editing that elevates brand storytelling and audience engagement.',
    icon: Video,
  },
  {
    title: 'AI/ML Development',
    description:
      'Intelligent systems and machine learning models that automate decisions and unlock hidden insights.',
    icon: BrainCircuit,
  },
]

export default function Services() {
  return (
    <section id="services" className="py-16 lg:py-20">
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
            What We Do
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-tight">
            Comprehensive solutions for the digital age
          </h2>
          <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
            From cloud infrastructure to artificial intelligence, we deliver the full
            spectrum of digital capabilities that modern enterprises demand.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.04 }}
              className="group relative bg-card/60 backdrop-blur-sm border border-border/40 rounded-xl p-6 lg:p-7 hover:border-primary/30 hover:bg-card/80 transition-all duration-500 hover:shadow-lg hover:shadow-primary/[0.03] cursor-default"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-11 h-11 rounded-lg bg-primary/[0.06] border border-primary/10 flex items-center justify-center group-hover:bg-primary/10 group-hover:border-primary/20 transition-all duration-500">
                  <service.icon
                    size={20}
                    className="text-primary/70 group-hover:text-primary transition-colors duration-500"
                    strokeWidth={1.5}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-semibold text-foreground mb-1.5 group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
              {/* Subtle corner accent on hover */}
              <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden rounded-tr-xl pointer-events-none">
                <div className="absolute top-0 right-0 w-8 h-[1px] bg-primary/0 group-hover:bg-primary/30 transition-all duration-500 origin-right" />
                <div className="absolute top-0 right-0 w-[1px] h-8 bg-primary/0 group-hover:bg-primary/30 transition-all duration-500 origin-top" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
