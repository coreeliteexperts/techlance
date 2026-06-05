'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { PageContent } from '@/lib/site-data'

type PremiumPageProps = {
  content: PageContent
  icon?: LucideIcon
  breadcrumb?: { label: string; href: string }[]
}

export default function PremiumPageContent({ content, icon: Icon, breadcrumb }: PremiumPageProps) {
  return (
    <>
      {/* Stats */}
      <section className="py-12 lg:py-16 border-b border-border/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid sm:grid-cols-3 gap-6">
            {content.stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center p-6 rounded-2xl border border-border/40 bg-card/60 backdrop-blur-sm"
              >
                <p className="text-3xl lg:text-4xl font-bold text-primary">{stat.value}</p>
                <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-medium text-primary uppercase tracking-[0.2em] mb-4">
              What We Deliver
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Built with precision, delivered with excellence
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {content.features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group p-6 lg:p-8 rounded-2xl border border-border/40 bg-card/60 backdrop-blur-sm hover:border-primary/30 hover:bg-card/90 transition-all duration-500"
              >
                <div className="flex items-start gap-4">
                  {Icon && (
                    <div className="flex-shrink-0 w-11 h-11 rounded-lg bg-primary/[0.06] border border-primary/10 flex items-center justify-center group-hover:bg-primary/10 transition-all duration-500">
                      <Icon size={20} className="text-primary/70 group-hover:text-primary" strokeWidth={1.5} />
                    </div>
                  )}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-16 lg:py-20 border-y border-border/30 bg-card/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-xs font-medium text-primary uppercase tracking-[0.2em] mb-4">
                Technology Stack
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mb-6">
                Tools and platforms we master
              </h2>
              <ul className="space-y-3">
                {content.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-muted-foreground">
                    <CheckCircle2 size={18} className="text-primary flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative rounded-2xl border border-border/40 bg-card/60 backdrop-blur-sm p-8 lg:p-10 overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/[0.04] rounded-full blur-2xl" />
              <p className="text-lg text-foreground/90 leading-relaxed relative">
                {content.description}
              </p>
              <Button asChild className="mt-8 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg group">
                <Link href="/contact">
                  Start a Project
                  <ArrowRight size={16} className="ml-2 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-2xl border border-border/40 bg-card overflow-hidden text-center px-8 py-16 lg:py-20"
          >
            <div className="absolute inset-0 -z-10">
              <div className="absolute top-0 left-1/3 w-[300px] h-[300px] rounded-full bg-primary/[0.04] blur-[100px]" />
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground max-w-2xl mx-auto">
              Ready to build with TechLance?
            </h2>
            <p className="mt-4 text-muted-foreground max-w-lg mx-auto">
              Let us discuss how we can help you achieve your goals with {content.eyebrow.toLowerCase()}.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg px-8 group">
                <Link href="/contact">
                  Get in Touch
                  <ArrowRight size={18} className="ml-2 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-lg px-8 border-border/60">
                <Link href="/process">See Our Process</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}

export function PageCTA({ title, description }: { title: string; description: string }) {
  return (
    <section className="py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-2xl border border-border/40 bg-card overflow-hidden text-center px-8 py-16 lg:py-20"
        >
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 left-1/3 w-[300px] h-[300px] rounded-full bg-primary/[0.04] blur-[100px]" />
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground max-w-2xl mx-auto">
            {title}
          </h2>
          <p className="mt-4 text-muted-foreground max-w-lg mx-auto">{description}</p>
          <Button asChild size="lg" className="mt-8 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg px-8 group">
            <Link href="/contact">
              Get in Touch
              <ArrowRight size={18} className="ml-2 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
