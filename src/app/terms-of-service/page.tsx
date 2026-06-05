import type { Metadata } from 'next'
import PageShell from '@/components/page-shell'
import PageHero from '@/components/page-hero'

export const metadata: Metadata = {
  title: 'Terms of Service | TechLance',
  description: 'TechLance terms of service — the terms governing use of our website and services.',
}

export default function TermsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Legal"
        title="Terms of Service"
        description="Last updated: June 1, 2026. Please read these terms carefully before using our services."
        breadcrumb={[{ label: 'Terms of Service', href: '/terms-of-service' }]}
      />
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-6 lg:px-8 space-y-8">
          {[
            {
              title: 'Acceptance of Terms',
              body: 'By accessing or using TechLance website and services, you agree to be bound by these Terms of Service. If you do not agree, please do not use our services.',
            },
            {
              title: 'Services',
              body: 'TechLance provides digital agency services including web development, cloud engineering, design, and consulting. Specific deliverables and timelines are defined in individual project agreements.',
            },
            {
              title: 'Intellectual Property',
              body: 'Upon full payment, clients receive ownership of custom work product created specifically for their project. TechLance retains rights to pre-existing tools, frameworks, and general knowledge.',
            },
            {
              title: 'Confidentiality',
              body: 'Both parties agree to maintain confidentiality of proprietary information shared during the engagement. NDAs are available upon request for all client projects.',
            },
            {
              title: 'Limitation of Liability',
              body: 'TechLance liability is limited to the fees paid for the specific service giving rise to the claim. We are not liable for indirect, incidental, or consequential damages.',
            },
            {
              title: 'Contact',
              body: 'Questions about these terms? Contact us at hello@techlance.com.',
            },
          ].map((section) => (
            <div key={section.title}>
              <h2 className="text-xl font-semibold text-foreground mb-3">{section.title}</h2>
              <p className="text-muted-foreground leading-relaxed">{section.body}</p>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  )
}
