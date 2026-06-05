import type { Metadata } from 'next'
import { industries, getIndustrySlugs } from '@/lib/site-data'
import IndustryPageClient from './industry-page-client'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return getIndustrySlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const industry = industries[slug]
  if (!industry) return { title: 'Industry Not Found | TechLance' }
  return {
    title: `${industry.eyebrow} | TechLance`,
    description: industry.description,
  }
}

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params
  return <IndustryPageClient slug={slug} />
}
