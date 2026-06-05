import type { Metadata } from 'next'
import Link from 'next/link'
import PageShell from '@/components/page-shell'
import PageHero from '@/components/page-hero'
import About from '@/components/about'
import { PageCTA } from '@/components/premium-page-content'

export const metadata: Metadata = {
  title: 'About Us | TechLance',
  description: 'Learn about TechLance — a premium digital agency delivering enterprise-grade engineering and design.',
}

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About TechLance"
        title="Engineering excellence, delivered by design"
        description="We are not a vendor. We are your engineering partner — building transformative digital products with deep expertise and rigorous design thinking."
        breadcrumb={[{ label: 'About', href: '/about' }]}
      />
      <About />
      <PageCTA
        title="Want to work with our team?"
        description="Discover how TechLance can become your long-term engineering partner."
      />
    </PageShell>
  )
}
