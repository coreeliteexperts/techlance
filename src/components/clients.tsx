'use client'

import { motion } from 'framer-motion'

const clients = [
  'Microsoft',
  'Google',
  'Amazon',
  'Meta',
  'Apple',
  'Netflix',
  'Spotify',
  'Slack',
]

export default function Clients() {
  return (
    <section className="py-10 lg:py-14 border-y border-border/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-xs font-medium text-muted-foreground/50 uppercase tracking-[0.2em]">
            Trusted by world-class organizations
          </p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {clients.map((client, i) => (
            <motion.div
              key={client}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="flex items-center justify-center h-16 group"
            >
              <span className="text-lg lg:text-xl font-semibold text-muted-foreground/25 group-hover:text-muted-foreground/50 transition-colors duration-500 tracking-tight">
                {client}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
