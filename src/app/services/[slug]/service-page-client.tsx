'use client'

import { notFound } from 'next/navigation'
import PageShell from '@/components/page-shell'
import PageHero from '@/components/page-hero'
import PremiumPageContent from '@/components/premium-page-content'
import { services } from '@/lib/site-data'

export default function ServicePageClient({ slug }: { slug: string }) {
  const service = services[slug]
  if (!service) notFound()

  return (
    <PageShell>
      <PageHero
        eyebrow={service.eyebrow}
        title={service.title}
        description={service.description}
        breadcrumb={[
          { label: 'Services', href: '/services' },
          { label: service.eyebrow, href: `/services/${service.slug}` },
        ]}
      />
      <PremiumPageContent content={service} icon={service.icon} />
    </PageShell>
  )
}
