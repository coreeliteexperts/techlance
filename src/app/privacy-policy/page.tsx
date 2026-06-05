import type { Metadata } from 'next'
import PageShell from '@/components/page-shell'
import PageHero from '@/components/page-hero'

export const metadata: Metadata = {
  title: 'Privacy Policy | TechLance',
  description: 'TechLance privacy policy — how we collect, use, and protect your data.',
}

export default function PrivacyPolicyPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="Last updated: June 1, 2026. Your privacy is important to us."
        breadcrumb={[{ label: 'Privacy Policy', href: '/privacy-policy' }]}
      />
      <LegalContent>
        <section>
          <h2>Information We Collect</h2>
          <p>
            We collect information you provide directly, such as your name, email address, company name, and project details when you contact us through our website or email.
          </p>
        </section>
        <section>
          <h2>How We Use Your Information</h2>
          <p>
            We use the information we collect to respond to your inquiries, provide our services, improve our website, and communicate with you about projects and updates you may be interested in.
          </p>
        </section>
        <section>
          <h2>Data Security</h2>
          <p>
            We implement industry-standard security measures to protect your personal information. All data is encrypted in transit and at rest, and access is restricted to authorized personnel only.
          </p>
        </section>
        <section>
          <h2>Third-Party Services</h2>
          <p>
            We may use third-party services for analytics, hosting, and communication. These providers are bound by confidentiality agreements and may only use your data to perform services on our behalf.
          </p>
        </section>
        <section>
          <h2>Your Rights</h2>
          <p>
            You have the right to access, correct, or delete your personal information. To exercise these rights, contact us at hello@techlance.com.
          </p>
        </section>
        <section>
          <h2>Contact</h2>
          <p>
            For questions about this privacy policy, reach out to hello@techlance.com.
          </p>
        </section>
      </LegalContent>
    </PageShell>
  )
}

function LegalContent({ children }: { children: React.ReactNode }) {
  return (
    <section className="py-16 lg:py-20">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-foreground [&_h2]:mb-3 [&_p]:text-muted-foreground [&_p]:leading-relaxed">
          {children}
        </div>
      </div>
    </section>
  )
}
