import { useEffect } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MessageCircle } from 'lucide-react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Process from './components/Process'
import Reviews from './components/Reviews'
import DigitalReach from './components/DigitalReach'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { WHATSAPP } from './data'

export default function App() {
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(refresh)
    window.addEventListener('load', refresh)
    return () => window.removeEventListener('load', refresh)
  }, [])

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Process />
        <Reviews />
        <DigitalReach />
        <Contact />
      </main>
      <Footer />
      <a
        href={WHATSAPP}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full text-navy-950 shadow-gold transition hover:-translate-y-0.5 sm:hidden"
        style={{ background: 'linear-gradient(120deg,#f3e3b3,#d9b75f 50%,#b88a2e)' }}
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
      </a>
    </>
  )
}
