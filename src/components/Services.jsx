import { useState } from 'react'
import { ArrowUpRight, Check, HardHat, Landmark, Scale, Users, Plus } from 'lucide-react'
import { AREAS, WHATSAPP } from '../data'
import beca from '../assets/dra-simone-beca.jpg'
import AnimatedContent from './AnimatedContent'

const ICONS = { HardHat, Landmark, Scale, Users }

export default function Services() {
  const [open, setOpen] = useState('trabalhista')

  return (
    <section id="areas" className="bg-mist py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <AnimatedContent stagger={0.12} distance={40} className="self-start lg:col-span-5">
          <h2 className="section-title font-semibold">
            Áreas de atuação
            <span className="mt-1 block font-light text-ink/80">para cada fase da vida.</span>
          </h2>
          <p className="mt-6 max-w-md text-[17px] leading-relaxed text-ink/75">
            Do emprego à aposentadoria, dos contratos à família. Escolha a área e veja em que situações podemos ajudar.
          </p>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-navy mt-8">
            Não sei qual é o meu caso
          </a>
          <figure className="relative mt-10 hidden max-w-[280px] overflow-hidden rounded-[28px] border border-gold-400/50 shadow-card lg:block">
            <img src={beca} alt="Dra. Simone vestindo beca" width="485" height="657" loading="lazy" className="block h-auto w-full" />
          </figure>
        </AnimatedContent>

        <AnimatedContent distance={60} duration={0.9} delay={0.1} className="lg:col-span-7">
        <ul>
          {AREAS.map((a) => {
            const Icon = ICONS[a.icon]
            const isOpen = open === a.id
            return (
              <li key={a.id} className="border-b border-navy-900/15 first:border-t">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`painel-${a.id}`}
                    id={`aba-${a.id}`}
                    onClick={() => setOpen(isOpen ? null : a.id)}
                    className="group flex w-full items-center gap-4 py-6 text-left"
                  >
                    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition duration-300 ${isOpen ? 'bg-navy-900 text-gold-300' : 'bg-white text-navy-700'}`}>
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="flex-1 text-xl font-medium tracking-tight sm:text-2xl">{a.title}</span>
                    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-navy-900/20 transition duration-300 group-hover:border-navy-900 ${isOpen ? 'rotate-45 bg-navy-900 text-white' : ''}`}>
                      <Plus className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </button>
                </h3>
                <div
                  id={`painel-${a.id}`}
                  role="region"
                  aria-labelledby={`aba-${a.id}`}
                  className={`grid transition-[grid-template-rows] duration-500 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                >
                  <div className="overflow-hidden">
                    <div className="pb-8 pl-0 sm:pl-[60px]">
                      <p className="max-w-lg text-base leading-relaxed text-ink/75">{a.summary}</p>
                      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                        {a.items.map((it) => (
                          <li key={it} className="flex gap-3 text-[15px] leading-snug text-ink/85">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
                            {it}
                          </li>
                        ))}
                      </ul>
                      <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700 underline decoration-gold-500 decoration-2 underline-offset-[6px] hover:text-navy-900">
                        Tirar dúvidas sobre {a.title}
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
        </AnimatedContent>
      </div>
    </section>
  )
}
