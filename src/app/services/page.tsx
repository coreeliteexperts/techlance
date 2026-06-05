import type { Metadata } from 'next'
import Link from 'next/link'
import PageShell from '@/components/page-shell'
import PageHero from '@/components/page-hero'
import Services from '@/components/services'
import { PageCTA } from '@/components/premium-page-content'
import { services } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Services | TechLance',
  description: 'Comprehensive digital services — web development, cloud engineering, AI/ML, UI/UX, and more.',
}

export default function ServicesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Our Services"
        title="Comprehensive solutions for the digital age"
        description="From cloud infrastructure to artificial intelligence, we deliver the full spectrum of digital capabilities that modern enterprises demand."
        breadcrumb={[{ label: 'Services', href: '/services' }]}
      />
      <Services />
      <section className="py-16 lg:py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <p className="text-xs font-medium text-primary uppercase tracking-[0.2em] mb-4">
            Explore Services
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mb-10">
            Deep dive into each capability
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.values(services).map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group p-6 rounded-xl border border-border/40 bg-card/60 hover:border-primary/30 hover:bg-card/90 transition-all duration-300"
              >
                <service.icon size={24} className="text-primary mb-4" strokeWidth={1.5} />
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                  {service.eyebrow}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                  {service.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <PageCTA
        title="Not sure which service you need?"
        description="Tell us about your project and we will recommend the right approach."
      />
    </PageShell>
  )
}
