import Navbar from '@/components/navbar'
import Hero from '@/components/hero'
import Clients from '@/components/clients'
import Services from '@/components/services'
import About from '@/components/about'
import Process from '@/components/process'
import Portfolio from '@/components/portfolio'
import Testimonials from '@/components/testimonials'
import Statistics from '@/components/statistics'
import CTABanner from '@/components/cta-banner'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Clients />
        <Services />
        <About />
        <Process />
        <Portfolio />
        <Testimonials />
        <Statistics />
        <CTABanner />
      </main>
      <Footer />
    </div>
  )
}
