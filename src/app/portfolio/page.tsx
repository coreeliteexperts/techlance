import type { Metadata } from 'next'
import PageShell from '@/components/page-shell'
import PageHero from '@/components/page-hero'
import Portfolio from '@/components/portfolio'
import { PageCTA } from '@/components/premium-page-content'

export const metadata: Metadata = {
  title: 'Portfolio | TechLance',
  description: 'Explore enterprise-grade projects delivered across fintech, healthcare, AI, and logistics.',
}

export default function PortfolioPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Case Studies"
        title="Products we have built speak for themselves"
        description="A curated selection of enterprise-grade projects delivered across fintech, healthcare, AI, and logistics verticals."
        breadcrumb={[{ label: 'Portfolio', href: '/portfolio' }]}
      />
      <Portfolio />
      <PageCTA
        title="Want results like these?"
        description="Let us discuss how we can deliver similar outcomes for your business."
      />
    </PageShell>
  )
}
