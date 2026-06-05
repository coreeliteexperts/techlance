import type { Metadata } from 'next'
import PageShell from '@/components/page-shell'
import PageHero from '@/components/page-hero'
import Testimonials from '@/components/testimonials'
import { PageCTA } from '@/components/premium-page-content'

export const metadata: Metadata = {
  title: 'Testimonials | TechLance',
  description: 'Hear from our partners about working with TechLance.',
}

export default function TestimonialsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Client Testimonials"
        title="What our partners say about working with us"
        description="Trusted by CTOs, VPs of Engineering, and founders at companies ranging from startups to Fortune 500."
        breadcrumb={[{ label: 'Testimonials', href: '/testimonials' }]}
      />
      <Testimonials />
      <PageCTA
        title="Join our growing list of partners"
        description="Experience the TechLance difference on your next project."
      />
    </PageShell>
  )
}
