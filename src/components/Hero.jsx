import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MessageCircle, Star } from 'lucide-react'
import { WHATSAPP } from '../data'
import { Diamond } from './Icons'
import OpenStatus from './OpenStatus'
import monograma from '../assets/monograma.png'
import foto from '../assets/dra-simone.jpg'

const MARQUEE = ['Direito Trabalhista', 'Direito Previdenciário', 'Direito Cível', 'Direito de Família', 'Atendimento em todo o Brasil']

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const section = useRef(null)
  const mark = useRef(null)
  const card = useRef(null)

  // paralaxe suave: a marca d'água sobe mais devagar que a página
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      const st = { trigger: section.current, start: 'top top', end: 'bottom top', scrub: true }
      gsap.to(mark.current, { yPercent: -28, rotate: -4, ease: 'none', scrollTrigger: st })
      gsap.to(card.current, { y: -40, ease: 'none', scrollTrigger: st })
    }, section)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={section} id="topo" className="hero-bg relative overflow-hidden text-white">
      {/* monograma como marca d'água */}
      <img
        ref={mark}
        src={monograma}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-24 w-[520px] max-w-none opacity-[0.06] lg:left-[18%] lg:top-16 lg:w-[760px]"
      />

      <div id="conteudo" className="relative mx-auto grid max-w-7xl items-end px-5 pb-0 pt-28 lg:min-h-[760px] lg:grid-cols-12 lg:px-8 lg:pt-32">
        {/* texto */}
        <div className="relative z-10 pb-10 lg:col-span-7 lg:pb-24">
          <div ref={card} className="rounded-[28px] border border-gold-400/30 bg-navy-950/35 p-7 shadow-card backdrop-blur-md sm:p-10 lg:max-w-[640px]">
            <div className="rise flex flex-wrap items-center gap-2" style={{ '--i': 0 }}>
              <OpenStatus />
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 py-1.5 pl-3 pr-4 text-[13px] font-medium text-white/90">
              <span className="flex text-gold-400" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </span>
              <span>5,0 · 44 avaliações no Google</span>
              </div>
            </div>

            <h1 className="mt-6 text-[2.35rem] leading-[1.06] tracking-[-0.025em] sm:text-[3.2rem] lg:text-[3.6rem]">
              <span className="rise block font-semibold" style={{ '--i': 1 }}>
                Defesa jurídica
              </span>
              <span className="rise block font-light text-white/90" style={{ '--i': 2 }}>
                com clareza do início ao fim.
              </span>
            </h1>

            <div className="draw mt-6 h-px w-28" style={{ background: 'linear-gradient(90deg,#d9b75f,transparent)' }} />

            <p className="rise mt-6 max-w-[34rem] text-base leading-relaxed text-white/80 sm:text-lg" style={{ '--i': 4 }}>
              Trabalhista, Previdenciário, Cível e Família. Atendimento em Osasco e em todo o Brasil, com a Dra. Simone.
            </p>

            <div className="rise mt-8 flex flex-col gap-3 sm:flex-row" style={{ '--i': 5 }}>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-gold">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Agendar pelo WhatsApp
              </a>
              <a href="#areas" className="btn-line">
                Ver áreas
              </a>
            </div>
          </div>
        </div>

        {/* retrato */}
        <div className="rise relative mx-auto mt-2 w-full max-w-[420px] self-end lg:absolute lg:bottom-0 lg:right-4 lg:mt-0 lg:w-[46%] lg:max-w-[560px]" style={{ '--i': 3 }}>
          <img
            src={foto}
            alt="Dra. Simone, advogada do escritório Ribeiro & Silva"
            width="675"
            height="837"
            fetchpriority="high"
            className="portrait-mask block h-auto w-full"
          />
        </div>
      </div>

      {/* faixa de áreas */}
      <div className="marquee relative z-20 overflow-hidden border-y border-gold-400/25 bg-navy-950 py-4" aria-label="Áreas de atuação">
        <div className="marquee-track flex w-max items-center">
          {[0, 1].map((dup) => (
            <ul key={dup} className="flex shrink-0 items-center" aria-hidden={dup === 1}>
              {MARQUEE.map((m) => (
                <li key={m} className="flex items-center whitespace-nowrap text-base font-medium text-white/90 sm:text-lg">
                  <span className="px-8">{m}</span>
                  <Diamond className="h-3 w-3 text-gold-400" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}
