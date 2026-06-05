import type { Metadata } from 'next'
import Link from 'next/link'
import PageShell from '@/components/page-shell'
import PageHero from '@/components/page-hero'
import { PageCTA } from '@/components/premium-page-content'
import { ArrowUpRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Blog | TechLance',
  description: 'Insights on engineering, design, and digital transformation from the TechLance team.',
}

const posts = [
  {
    slug: 'scaling-nextjs-at-enterprise',
    category: 'Engineering',
    title: 'Scaling Next.js Applications at Enterprise Level',
    excerpt: 'Lessons learned from building production Next.js apps that serve millions of users daily.',
    date: 'May 15, 2026',
    readTime: '8 min read',
  },
  {
    slug: 'ai-integration-best-practices',
    category: 'AI/ML',
    title: 'Best Practices for LLM Integration in Production',
    excerpt: 'How to embed GPT and Claude into your workflows without compromising security or performance.',
    date: 'May 8, 2026',
    readTime: '6 min read',
  },
  {
    slug: 'design-systems-that-scale',
    category: 'Design',
    title: 'Building Design Systems That Scale With Your Product',
    excerpt: 'A practical guide to creating component libraries that grow with your engineering team.',
    date: 'Apr 28, 2026',
    readTime: '10 min read',
  },
  {
    slug: 'cloud-cost-optimization',
    category: 'DevOps',
    title: 'Cloud Cost Optimization Without Sacrificing Performance',
    excerpt: 'FinOps strategies that reduced our clients infrastructure spend by an average of 35%.',
    date: 'Apr 12, 2026',
    readTime: '7 min read',
  },
  {
    slug: 'fintech-compliance-guide',
    category: 'Industry',
    title: 'Navigating PCI-DSS Compliance for Fintech Startups',
    excerpt: 'A step-by-step guide to building payment systems that meet regulatory requirements.',
    date: 'Mar 30, 2026',
    readTime: '12 min read',
  },
  {
    slug: 'mobile-app-performance',
    category: 'Mobile',
    title: 'React Native Performance Optimization Techniques',
    excerpt: 'Proven patterns for building cross-platform apps that feel truly native.',
    date: 'Mar 18, 2026',
    readTime: '9 min read',
  },
]

export default function BlogPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Blog"
        title="Insights from the TechLance team"
        description="Engineering deep-dives, design principles, and industry perspectives from the people building enterprise-grade products."
        breadcrumb={[{ label: 'Blog', href: '/blog' }]}
      />

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href="/contact"
                className="group flex flex-col rounded-2xl border border-border/40 bg-card/60 overflow-hidden hover:border-primary/30 hover:bg-card/90 transition-all duration-300"
              >
                <div className="h-1 bg-gradient-to-r from-primary/30 via-primary to-secondary/40" />
                <div className="p-6 lg:p-7 flex flex-col flex-1">
                  <span className="text-xs font-medium text-primary uppercase tracking-wider">
                    {post.category}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed line-clamp-3 flex-1">
                    {post.excerpt}
                  </p>
                  <div className="mt-5 flex items-center justify-between text-xs text-muted-foreground">
                    <span>{post.date}</span>
                    <span>{post.readTime}</span>
                  </div>
                  <div className="mt-4 flex items-center gap-1 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                    Read more
                    <ArrowUpRight size={14} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PageCTA
        title="Stay in the loop"
        description="Subscribe to our newsletter for the latest insights on engineering and design."
      />
    </PageShell>
  )
}
