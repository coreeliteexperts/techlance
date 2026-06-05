'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    quote:
      'TechLance transformed our legacy platform into a modern, scalable system that handles 10x our previous load. Their engineering rigor and attention to detail are unmatched.',
    author: 'Sarah Chen',
    role: 'CTO, NexusPay',
    rating: 5,
  },
  {
    quote:
      'Working with TechLance felt like adding a senior engineering team overnight. They understood our domain immediately and delivered a product that exceeded our expectations.',
    author: 'Marcus Rodriguez',
    role: 'VP Engineering, Meridian Health',
    rating: 5,
  },
  {
    quote:
      'The AI platform TechLance built for us reduced our model deployment time from weeks to hours. They are genuine experts in machine learning infrastructure.',
    author: 'Dr. Emily Watson',
    role: 'Head of AI, Velocity AI',
    rating: 5,
  },
  {
    quote:
      'TechLance delivered our logistics platform on time and under budget. The system they built is now the backbone of our operations across three continents.',
    author: 'James Okafor',
    role: 'COO, Atlas Logistics',
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 lg:py-20">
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
            Client Testimonials
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-tight">
            What our partners say about working with us
          </h2>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-5">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group relative bg-card/60 backdrop-blur-sm border border-border/40 rounded-xl p-7 lg:p-8 hover:border-primary/20 transition-all duration-500"
            >
              {/* Quote icon */}
              <Quote
                size={28}
                className="text-primary/10 mb-5 group-hover:text-primary/15 transition-colors duration-500"
                strokeWidth={1.5}
              />

              {/* Rating */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, j) => (
                  <Star
                    key={j}
                    size={14}
                    className="text-primary fill-primary/80"
                  />
                ))}
              </div>

              {/* Quote text */}
              <blockquote className="text-base text-foreground/90 leading-relaxed mb-6">
                {testimonial.quote}
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-3 pt-5 border-t border-border/30">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-sm font-semibold text-primary">
                    {testimonial.author
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {testimonial.author}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.role}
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
