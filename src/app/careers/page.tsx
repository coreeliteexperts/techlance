import type { Metadata } from 'next'
import Link from 'next/link'
import PageShell from '@/components/page-shell'
import PageHero from '@/components/page-hero'
import { PageCTA } from '@/components/premium-page-content'
import { ArrowUpRight, MapPin } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Careers | TechLance',
  description: 'Join TechLance and build enterprise-grade products with a world-class engineering team.',
}

const openings = [
  {
    title: 'Senior Full-Stack Engineer',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
  },
  {
    title: 'UI/UX Designer',
    department: 'Design',
    location: 'San Francisco, CA',
    type: 'Full-time',
  },
  {
    title: 'DevOps Engineer',
    department: 'Infrastructure',
    location: 'Remote',
    type: 'Full-time',
  },
  {
    title: 'AI/ML Engineer',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
  },
  {
    title: 'Project Manager',
    department: 'Operations',
    location: 'New York, NY',
    type: 'Full-time',
  },
]

export default function CareersPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Careers"
        title="Build the future with us"
        description="Join a team of senior engineers and designers who ship products that serve millions. We offer competitive compensation, remote flexibility, and meaningful work."
        breadcrumb={[{ label: 'Careers', href: '/careers' }]}
      />

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <p className="text-xs font-medium text-primary uppercase tracking-[0.2em] mb-4">
            Open Positions
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mb-10">
            Current openings
          </h2>
          <div className="space-y-4">
            {openings.map((job) => (
              <Link
                key={job.title}
                href="/contact"
                className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-xl border border-border/40 bg-card/60 hover:border-primary/30 hover:bg-card/90 transition-all duration-300"
              >
                <div>
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                    {job.title}
                  </h3>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                    <span>{job.department}</span>
                    <span className="text-border">·</span>
                    <span className="flex items-center gap-1">
                      <MapPin size={14} />
                      {job.location}
                    </span>
                    <span className="text-border">·</span>
                    <span>{job.type}</span>
                  </div>
                </div>
                <ArrowUpRight size={20} className="text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PageCTA
        title="Don't see the right role?"
        description="Send us your resume — we're always looking for exceptional talent."
      />
    </PageShell>
  )
}
