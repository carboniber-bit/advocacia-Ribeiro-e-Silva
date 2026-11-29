import { useState } from 'react'
import { ArrowLeft, ArrowRight, Star } from 'lucide-react'
import { REVIEWS } from '../data'
import AnimatedContent from './AnimatedContent'

export default function Reviews() {
  const [i, setI] = useState(0)
  const go = (d) => setI((v) => (v + d + REVIEWS.length) % REVIEWS.length)
  const r = REVIEWS[i]

  return (
    <section id="avaliacoes" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-5xl px-5 lg:px-8">
        <AnimatedContent distance={40}>
        <h2 className="section-title text-center font-semibold">
          O que dizem os clientes
          <span className="block font-light text-ink/80">no Google.</span>
        </h2>
        </AnimatedContent>

        <AnimatedContent tilt={14} distance={60} duration={1} className="mt-12">
        <figure className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-navy-600 via-navy-800 to-navy-900 p-8 text-white shadow-card sm:p-14">
          <div className="flex items-center gap-1 text-gold-400" role="img" aria-label="5 de 5 estrelas">
            {Array.from({ length: 5 }).map((_, k) => (
              <Star key={k} className="h-5 w-5 fill-current" aria-hidden="true" />
            ))}
          </div>
          <blockquote key={i} className="rise mt-6 text-xl font-light leading-[1.55] sm:text-[1.65rem]" aria-live="polite">
            “{r.text}”
          </blockquote>
          <figcaption className="mt-8 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-400 text-base font-semibold text-navy-950" aria-hidden="true">
                {r.name.charAt(0)}
              </span>
              <div>
                <p className="font-semibold">{r.name}</p>
                <p className="text-sm text-white/65">Avaliação no Google</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => go(-1)} aria-label="Avaliação anterior" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 transition hover:border-gold-400 hover:text-gold-300">
                <ArrowLeft className="h-5 w-5" />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Próxima avaliação" className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-navy-900 transition hover:bg-gold-300">
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </figcaption>
        </figure>
        </AnimatedContent>
        <p className="mt-4 text-center text-sm text-ink/60">
          {i + 1} de {REVIEWS.length} · Nota 5,0 com 44 avaliações no Google
        </p>
      </div>
    </section>
  )
}
