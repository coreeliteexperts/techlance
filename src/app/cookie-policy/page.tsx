import type { Metadata } from 'next'
import PageShell from '@/components/page-shell'
import PageHero from '@/components/page-hero'

export const metadata: Metadata = {
  title: 'Cookie Policy | TechLance',
  description: 'TechLance cookie policy — how we use cookies and similar technologies.',
}

export default function CookiePolicyPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Legal"
        title="Cookie Policy"
        description="Last updated: June 1, 2026. Learn how we use cookies on our website."
        breadcrumb={[{ label: 'Cookie Policy', href: '/cookie-policy' }]}
      />
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-6 lg:px-8 space-y-8">
          {[
            {
              title: 'What Are Cookies',
              body: 'Cookies are small text files stored on your device when you visit our website. They help us provide a better experience by remembering your preferences and understanding how you use our site.',
            },
            {
              title: 'Cookies We Use',
              body: 'We use essential cookies required for the website to function, analytics cookies to understand usage patterns, and preference cookies to remember your theme and settings.',
            },
            {
              title: 'Managing Cookies',
              body: 'You can control cookies through your browser settings. Disabling certain cookies may affect website functionality, such as theme preferences.',
            },
            {
              title: 'Third-Party Cookies',
              body: 'We may use third-party analytics services that set their own cookies. These services help us improve our website and are subject to their respective privacy policies.',
            },
            {
              title: 'Contact',
              body: 'For questions about our cookie policy, contact hello@techlance.com.',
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
