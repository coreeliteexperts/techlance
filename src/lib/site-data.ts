import type { LucideIcon } from 'lucide-react'
import {
  BrainCircuit,
  Cloud,
  Globe,
  TrendingUp,
  Figma,
  Building2,
  HeartPulse,
  Layers,
  ShoppingCart,
  Truck,
  GraduationCap,
} from 'lucide-react'

export type PageContent = {
  slug: string
  eyebrow: string
  title: string
  description: string
  features: { title: string; description: string }[]
  stats: { value: string; label: string }[]
  highlights: string[]
}

export const navLinks = [
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Process', href: '/process' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Testimonials', href: '/testimonials' },
  { label: 'Contact', href: '/contact' },
] as const

export const footerLinks = {
  Services: [
    { label: 'Web Development', href: '/services/web-development' },
    { label: 'Mobile Apps', href: '/services/mobile-apps' },
    { label: 'Cloud Engineering', href: '/services/cloud-engineering' },
    { label: 'AI/ML Development', href: '/services/ai-ml-development' },
    { label: 'UI/UX Design', href: '/services/ui-ux-design' },
    { label: 'Digital Marketing', href: '/services/digital-marketing' },
  ],
  Company: [
    { label: 'About Us', href: '/about' },
    { label: 'Our Process', href: '/process' },
    { label: 'Case Studies', href: '/portfolio' },
    { label: 'Careers', href: '/careers' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ],
  Industries: [
    { label: 'Fintech', href: '/industries/fintech' },
    { label: 'Healthcare', href: '/industries/healthcare' },
    { label: 'SaaS', href: '/industries/saas' },
    { label: 'E-Commerce', href: '/industries/e-commerce' },
    { label: 'Logistics', href: '/industries/logistics' },
    { label: 'Education', href: '/industries/education' },
  ],
} as const

export const legalLinks = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms of Service', href: '/terms-of-service' },
  { label: 'Cookie Policy', href: '/cookie-policy' },
] as const

export const services: Record<string, PageContent & { icon: LucideIcon }> = {
  'web-development': {
    slug: 'web-development',
    icon: Globe,
    eyebrow: 'Web Development',
    title: 'High-performance web applications built for scale',
    description:
      'We craft modern web platforms with Next.js, React, and cloud-native architectures — optimized for speed, security, and seamless user experiences.',
    features: [
      { title: 'Full-Stack Engineering', description: 'End-to-end development from API design to polished front-end interfaces.' },
      { title: 'Performance Optimization', description: 'Sub-second load times with SSR, edge caching, and intelligent code splitting.' },
      { title: 'Enterprise Security', description: 'SOC 2 aligned practices, OWASP compliance, and robust authentication flows.' },
      { title: 'Scalable Architecture', description: 'Microservices and serverless patterns that grow with your user base.' },
    ],
    stats: [
      { value: '200+', label: 'Web products shipped' },
      { value: '99.9%', label: 'Uptime SLA' },
      { value: '40%', label: 'Faster delivery' },
    ],
    highlights: ['Next.js & React', 'TypeScript', 'AWS / GCP / Azure', 'PostgreSQL & Redis'],
  },
  'mobile-apps': {
    slug: 'mobile-apps',
    icon: Globe,
    eyebrow: 'Mobile Apps',
    title: 'Native and cross-platform mobile experiences',
    description:
      'From iOS and Android native apps to React Native solutions, we build mobile products that users love and businesses rely on.',
    features: [
      { title: 'Cross-Platform Delivery', description: 'React Native and Flutter apps with near-native performance.' },
      { title: 'Offline-First Design', description: 'Resilient apps that work flawlessly in low-connectivity environments.' },
      { title: 'App Store Optimization', description: 'Launch strategy, store listings, and analytics integration.' },
      { title: 'Push & Real-Time', description: 'Notifications, WebSocket sync, and live data updates.' },
    ],
    stats: [
      { value: '50+', label: 'Apps launched' },
      { value: '4.8★', label: 'Average store rating' },
      { value: '2M+', label: 'Active users served' },
    ],
    highlights: ['React Native', 'Swift & Kotlin', 'Firebase', 'App Store & Play Store'],
  },
  'cloud-engineering': {
    slug: 'cloud-engineering',
    icon: Cloud,
    eyebrow: 'Cloud Engineering',
    title: 'Cloud infrastructure that never sleeps',
    description:
      'DevOps, CI/CD, and cloud-native architectures engineered for resilience, observability, and cost efficiency at enterprise scale.',
    features: [
      { title: 'Infrastructure as Code', description: 'Terraform and Pulumi pipelines for reproducible, version-controlled infra.' },
      { title: 'CI/CD Automation', description: 'Zero-downtime deployments with automated testing and rollback strategies.' },
      { title: 'Observability Stack', description: 'Metrics, logs, and tracing with Datadog, Grafana, or CloudWatch.' },
      { title: 'Cost Optimization', description: 'Right-sizing, reserved instances, and FinOps practices to reduce spend.' },
    ],
    stats: [
      { value: '35%', label: 'Avg. cost reduction' },
      { value: '10x', label: 'Deployment frequency' },
      { value: '99.99%', label: 'Infrastructure uptime' },
    ],
    highlights: ['Kubernetes', 'Terraform', 'AWS / GCP / Azure', 'Docker'],
  },
  'ai-ml-development': {
    slug: 'ai-ml-development',
    icon: BrainCircuit,
    eyebrow: 'AI/ML Development',
    title: 'Intelligent systems that drive real outcomes',
    description:
      'From predictive models to LLM integrations, we build production-grade AI systems that automate decisions and unlock hidden insights.',
    features: [
      { title: 'Custom ML Models', description: 'TensorFlow and PyTorch models trained on your proprietary data.' },
      { title: 'LLM Integration', description: 'GPT, Claude, and open-source LLMs embedded into your workflows.' },
      { title: 'MLOps Pipelines', description: 'Automated training, versioning, and deployment with monitoring.' },
      { title: 'Computer Vision & NLP', description: 'Document processing, image recognition, and conversational AI.' },
    ],
    stats: [
      { value: '40%', label: 'Faster model deployment' },
      { value: '85%', label: 'Prediction accuracy' },
      { value: '30+', label: 'AI products delivered' },
    ],
    highlights: ['Python', 'TensorFlow', 'Kubernetes', 'OpenAI / Anthropic'],
  },
  'ui-ux-design': {
    slug: 'ui-ux-design',
    icon: Figma,
    eyebrow: 'UI/UX Design',
    title: 'Design that converts and delights',
    description:
      'Research-driven interface design that transforms complex workflows into intuitive, premium experiences users remember.',
    features: [
      { title: 'User Research', description: 'Interviews, usability testing, and data-driven persona development.' },
      { title: 'Design Systems', description: 'Scalable component libraries with Figma tokens and documentation.' },
      { title: 'Prototyping', description: 'Interactive high-fidelity prototypes for stakeholder validation.' },
      { title: 'Accessibility', description: 'WCAG 2.1 AA compliant designs for inclusive experiences.' },
    ],
    stats: [
      { value: '60%', label: 'Conversion uplift' },
      { value: '150+', label: 'Design systems built' },
      { value: '3x', label: 'Faster design handoff' },
    ],
    highlights: ['Figma', 'Design Tokens', 'User Testing', 'Accessibility'],
  },
  'digital-marketing': {
    slug: 'digital-marketing',
    icon: TrendingUp,
    eyebrow: 'Digital Marketing',
    title: 'Growth strategies backed by data',
    description:
      'Full-funnel digital marketing that amplifies reach, generates qualified leads, and accelerates revenue for B2B and B2C brands.',
    features: [
      { title: 'SEO & Content', description: 'Technical SEO audits and content strategies that rank and convert.' },
      { title: 'Paid Acquisition', description: 'Google, LinkedIn, and Meta campaigns with ROAS optimization.' },
      { title: 'Marketing Analytics', description: 'Attribution modeling, funnel analysis, and conversion tracking.' },
      { title: 'Brand Strategy', description: 'Positioning, messaging, and visual identity alignment.' },
    ],
    stats: [
      { value: '3.2x', label: 'Average ROAS' },
      { value: '180%', label: 'Organic traffic growth' },
      { value: '500+', label: 'Campaigns managed' },
    ],
    highlights: ['Google Ads', 'SEO', 'Analytics', 'Content Strategy'],
  },
}

export const industries: Record<string, PageContent & { icon: LucideIcon }> = {
  fintech: {
    slug: 'fintech',
    icon: Building2,
    eyebrow: 'Fintech',
    title: 'Financial technology built for trust and scale',
    description:
      'PCI-DSS compliant payment systems, banking platforms, and trading infrastructure engineered for security, speed, and regulatory compliance.',
    features: [
      { title: 'Payment Infrastructure', description: 'Real-time processing, fraud detection, and multi-currency support.' },
      { title: 'Regulatory Compliance', description: 'PCI-DSS, SOC 2, and regional financial regulations built in.' },
      { title: 'Open Banking APIs', description: 'Secure API layers for third-party integrations and partnerships.' },
      { title: 'Risk & Analytics', description: 'ML-powered fraud detection and real-time financial dashboards.' },
    ],
    stats: [
      { value: '$2B+', label: 'Transactions processed' },
      { value: '15+', label: 'Fintech products' },
      { value: '99.99%', label: 'Payment uptime' },
    ],
    highlights: ['PCI-DSS', 'Real-Time Payments', 'KYC/AML', 'Blockchain'],
  },
  healthcare: {
    slug: 'healthcare',
    icon: HeartPulse,
    eyebrow: 'Healthcare',
    title: 'HIPAA-compliant digital health solutions',
    description:
      'Patient management platforms, telehealth systems, and clinical tools that improve outcomes while meeting the strictest compliance standards.',
    features: [
      { title: 'Telehealth Platforms', description: 'Video consultations, scheduling, and EHR integrations.' },
      { title: 'HIPAA Compliance', description: 'End-to-end encryption, audit logs, and BAA-ready infrastructure.' },
      { title: 'FHIR Integration', description: 'Interoperable health data exchange with HL7 FHIR standards.' },
      { title: 'Patient Portals', description: 'Self-service portals for records, appointments, and billing.' },
    ],
    stats: [
      { value: '500+', label: 'Clinics served' },
      { value: '1M+', label: 'Patients managed' },
      { value: '100%', label: 'HIPAA compliant' },
    ],
    highlights: ['HIPAA', 'FHIR', 'Telehealth', 'EHR Integration'],
  },
  saas: {
    slug: 'saas',
    icon: Layers,
    eyebrow: 'SaaS',
    title: 'Multi-tenant platforms that scale globally',
    description:
      'Subscription billing, tenant isolation, and analytics dashboards — everything you need to launch and grow a world-class SaaS product.',
    features: [
      { title: 'Multi-Tenancy', description: 'Secure tenant isolation with shared infrastructure efficiency.' },
      { title: 'Subscription Billing', description: 'Stripe integration with usage-based and tiered pricing models.' },
      { title: 'Admin Dashboards', description: 'Role-based access, analytics, and customer management portals.' },
      { title: 'API-First Design', description: 'Developer-friendly REST and GraphQL APIs with documentation.' },
    ],
    stats: [
      { value: '40+', label: 'SaaS products launched' },
      { value: '10M+', label: 'End users served' },
      { value: '99.9%', label: 'Platform uptime' },
    ],
    highlights: ['Stripe', 'Multi-Tenant', 'GraphQL', 'AWS'],
  },
  'e-commerce': {
    slug: 'e-commerce',
    icon: ShoppingCart,
    eyebrow: 'E-Commerce',
    title: 'Commerce experiences that drive revenue',
    description:
      'Headless storefronts, inventory systems, and checkout flows optimized for conversion, speed, and seamless omnichannel experiences.',
    features: [
      { title: 'Headless Commerce', description: 'Decoupled frontends with Shopify, Medusa, or custom backends.' },
      { title: 'Checkout Optimization', description: 'One-click checkout, cart recovery, and payment flexibility.' },
      { title: 'Inventory Management', description: 'Real-time stock sync across warehouses and sales channels.' },
      { title: 'Personalization', description: 'AI-driven product recommendations and dynamic pricing.' },
    ],
    stats: [
      { value: '45%', label: 'Conversion uplift' },
      { value: '25+', label: 'Stores launched' },
      { value: '$500M+', label: 'GMV processed' },
    ],
    highlights: ['Headless CMS', 'Stripe', 'Shopify', 'Personalization'],
  },
  logistics: {
    slug: 'logistics',
    icon: Truck,
    eyebrow: 'Logistics',
    title: 'Supply chain intelligence in real time',
    description:
      'Fleet management, route optimization, and warehouse systems that reduce costs and deliver visibility across your entire supply chain.',
    features: [
      { title: 'Fleet Tracking', description: 'GPS integration, driver management, and real-time ETA updates.' },
      { title: 'Route Optimization', description: 'AI-powered routing that reduces fuel costs and delivery times.' },
      { title: 'Warehouse Management', description: 'Inventory scanning, pick-pack-ship automation, and WMS integration.' },
      { title: 'IoT Integration', description: 'Sensor data from vehicles and warehouses for predictive maintenance.' },
    ],
    stats: [
      { value: '35%', label: 'Cost reduction' },
      { value: '3', label: 'Continents served' },
      { value: '10K+', label: 'Vehicles tracked' },
    ],
    highlights: ['IoT', 'Route AI', 'Real-Time Tracking', 'WMS'],
  },
  education: {
    slug: 'education',
    icon: GraduationCap,
    eyebrow: 'Education',
    title: 'Learning platforms for the digital age',
    description:
      'Adaptive learning systems, LMS platforms, and EdTech tools that personalize education and scale to millions of learners worldwide.',
    features: [
      { title: 'Adaptive Learning', description: 'AI-driven curriculum personalization based on learner performance.' },
      { title: 'LMS Platforms', description: 'Course management, assessments, and progress tracking at scale.' },
      { title: 'Live Classrooms', description: 'WebRTC-powered virtual classrooms with recording and breakout rooms.' },
      { title: 'Analytics Dashboards', description: 'Instructor and admin insights into engagement and outcomes.' },
    ],
    stats: [
      { value: '2M+', label: 'Students reached' },
      { value: '30', label: 'Countries' },
      { value: '85%', label: 'Completion rate' },
    ],
    highlights: ['WebRTC', 'Adaptive AI', 'LMS', 'Analytics'],
  },
}

export function getServiceSlugs() {
  return Object.keys(services)
}

export function getIndustrySlugs() {
  return Object.keys(industries)
}
