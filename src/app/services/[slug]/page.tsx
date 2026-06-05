import type { Metadata } from 'next'
import { services, getServiceSlugs } from '@/lib/site-data'
import ServicePageClient from './service-page-client'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return getServiceSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const service = services[slug]
  if (!service) return { title: 'Service Not Found | TechLance' }
  return {
    title: `${service.eyebrow} | TechLance`,
    description: service.description,
  }
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  return <ServicePageClient slug={slug} />
}
