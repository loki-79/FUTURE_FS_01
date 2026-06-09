import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import HeroSection from '@/components/HeroSection'
import AboutSection from '@/components/AboutSection'
import FeaturedProjects from '@/components/FeaturedProjects'
import ContactSection from '@/components/ContactSection'

export default function Home() {
  return (
    <main className="min-h-screen grid-bg">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <FeaturedProjects />
      <ContactSection />
      <Footer />
    </main>
  )
}
