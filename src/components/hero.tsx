'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ArrowRight, Play } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-18">
      {/* Subtle background effects */}
      <div className="absolute inset-0 -z-10">
        {/* Gradient orbs */}
        <motion.div
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -30, 20, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-primary/[0.04] blur-[120px]"
        />
        <motion.div
          animate={{
            x: [0, -25, 15, 0],
            y: [0, 25, -15, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] rounded-full bg-secondary/[0.04] blur-[120px]"
        />
        <motion.div
          animate={{
            x: [0, 20, -10, 0],
            y: [0, -20, 10, 0],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-accent/[0.03] blur-[100px]"
        />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(hsl(183.2 80% 19.8%) 1px, transparent 1px), linear-gradient(90deg, hsl(183.2 80% 19.8%) 1px, transparent 1px)`,
            backgroundSize: '80px 80px',
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-8 lg:py-12">
        <div className="flex flex-col items-center text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/60 backdrop-blur-sm px-4 py-1.5 mb-8">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                Engineering Digital Excellence
              </span>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground max-w-5xl leading-[1.05]"
          >
            We build digital{' '}
            <span className="relative inline-block">
              <span className="relative z-10 text-primary">products</span>
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 1, ease: [0.22, 1, 0.36, 1] }}
                className="absolute bottom-2 left-0 right-0 h-3 bg-primary/10 rounded-full origin-left"
              />
            </span>{' '}
            that scale
            <br className="hidden sm:block" /> with your ambition
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-6 lg:mt-8 text-lg lg:text-xl text-muted-foreground max-w-2xl leading-relaxed"
          >
            TechLance partners with ambitious companies to design, engineer, and
            launch transformative digital experiences that drive measurable growth.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-10 lg:mt-12 flex flex-col sm:flex-row items-center gap-4"
          >
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg px-8 h-12 text-base font-medium transition-all duration-300 hover:shadow-xl hover:shadow-primary/20 group"
            >
              <a href="#contact">
                Start a Project
                <ArrowRight
                  size={18}
                  className="ml-2 transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-lg px-8 h-12 text-base font-medium border-border/60 hover:bg-muted/50 transition-all duration-300 group"
            >
              <a href="#portfolio">
                <Play
                  size={16}
                  className="mr-2 text-primary transition-transform duration-300 group-hover:scale-110"
                />
                View Our Work
              </a>
            </Button>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-16 lg:mt-20 flex flex-col items-center gap-4"
          >
            <p className="text-xs font-medium text-muted-foreground/60 uppercase tracking-widest">
              Trusted by industry leaders
            </p>
            <div className="flex items-center gap-8 lg:gap-12 opacity-30">
              {['Accenture', 'Deloitte', 'McKinsey', 'Stripe', 'Vercel'].map(
                (name) => (
                  <span
                    key={name}
                    className="text-sm lg:text-base font-semibold tracking-tight text-foreground whitespace-nowrap"
                  >
                    {name}
                  </span>
                )
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
