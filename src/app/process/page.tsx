import type { Metadata } from 'next'
import PageShell from '@/components/page-shell'
import PageHero from '@/components/page-hero'
import Process from '@/components/process'
import { PageCTA } from '@/components/premium-page-content'

export const metadata: Metadata = {
  title: 'Our Process | TechLance',
  description: 'Discover TechLance proven delivery methodology — from discovery to deployment.',
}

export default function ProcessPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Our Process"
        title="A proven framework for delivering excellence"
        description="Our structured methodology ensures transparency, velocity, and quality at every stage of your product journey."
        breadcrumb={[{ label: 'Process', href: '/process' }]}
      />
      <Process />
      <PageCTA
        title="Ready to start your project?"
        description="Book a discovery call and see our process in action."
      />
    </PageShell>
  )
}
