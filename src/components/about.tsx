'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, Shield, Zap, Users } from 'lucide-react'

const stats = [
  {
    icon: Shield,
    label: 'Enterprise-Grade Security',
    description: 'SOC 2 compliant processes protecting your data at every layer.',
  },
  {
    icon: Zap,
    label: 'Rapid Time-to-Market',
    description: 'Agile delivery methodology that ships production-ready products 40% faster.',
  },
  {
    icon: Users,
    label: 'Dedicated Teams',
    description: 'Senior engineers and designers embedded in your workflow from day one.',
  },
]

export default function About() {
  return (
    <section id="about" className="py-16 lg:py-20 border-y border-border/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs font-medium text-primary uppercase tracking-[0.2em] mb-4">
              About TechLance
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-tight">
              Engineering excellence,<br />
              delivered by design
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              TechLance was founded on the conviction that transformative digital
              products require both deep engineering expertise and rigorous design
              thinking. We are not a vendor. We are your engineering partner.
            </p>
            <p className="mt-4 text-base text-muted-foreground leading-relaxed">
              Our team of senior engineers, architects, and designers has collectively
              delivered over 200 enterprise-scale products for companies ranging from
              Series A startups to Fortune 100 enterprises. Every engagement is led by
              professionals who have built and scaled systems that serve millions.
            </p>
            <div className="mt-8">
              <Button
                asChild
                variant="outline"
                className="rounded-lg px-6 bg-primary hover:bg-primary/90 text-primary-foreground group transition-all duration-300"
              >
                <Link href="/process">
                  Our Process
                  <ArrowRight
                    size={16}
                    className="ml-2 transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </Link>
              </Button>
            </div>
          </motion.div>

          {/* Right - Values */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="space-y-6"
          >
            {stats.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className="group flex gap-5 p-5 rounded-xl border border-border/30 bg-background/50 hover:border-primary/20 hover:bg-background/80 transition-all duration-500"
              >
                <div className="flex-shrink-0 w-11 h-11 rounded-lg bg-primary/[0.06] border border-primary/10 flex items-center justify-center group-hover:bg-primary/10 transition-all duration-500">
                  <item.icon
                    size={20}
                    className="text-primary/70 group-hover:text-primary transition-colors duration-500"
                    strokeWidth={1.5}
                  />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-foreground mb-1">
                    {item.label}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
