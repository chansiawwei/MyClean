import Navbar            from '@/components/Navbar'
import Hero              from '@/components/Hero'
import ComplianceMarquee from '@/components/ComplianceMarquee'
import Problem           from '@/components/Problem'
import Services          from '@/components/Services'
import HowItWorks        from '@/components/HowItWorks'
import WhyUs             from '@/components/WhyUs'
import AboutUs           from '@/components/AboutUs'
import Portfolio         from '@/components/Portfolio'
import Contact           from '@/components/Contact'
import Footer            from '@/components/Footer'
import FloatingWhatsApp  from '@/components/FloatingWhatsApp'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ComplianceMarquee />
        <Problem />
        <Services />
        <HowItWorks />
        <WhyUs />
        <AboutUs />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
