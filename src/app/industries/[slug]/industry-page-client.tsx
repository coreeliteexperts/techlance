'use client'

import { notFound } from 'next/navigation'
import PageShell from '@/components/page-shell'
import PageHero from '@/components/page-hero'
import PremiumPageContent from '@/components/premium-page-content'
import { industries } from '@/lib/site-data'

export default function IndustryPageClient({ slug }: { slug: string }) {
  const industry = industries[slug]
  if (!industry) notFound()

  return (
    <PageShell>
      <PageHero
        eyebrow={industry.eyebrow}
        title={industry.title}
        description={industry.description}
        breadcrumb={[
          { label: 'Industries', href: '/services' },
          { label: industry.eyebrow, href: `/industries/${industry.slug}` },
        ]}
      />
      <PremiumPageContent content={industry} icon={industry.icon} />
    </PageShell>
  )
}
