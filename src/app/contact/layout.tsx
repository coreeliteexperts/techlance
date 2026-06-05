import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact | TechLance',
  description: 'Get in touch with TechLance to discuss your next project.',
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children
}
