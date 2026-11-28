import { STEPS } from '../data'
import AnimatedContent from './AnimatedContent'

export default function Process() {
  return (
    <section id="atendimento" className="relative overflow-hidden bg-gradient-to-b from-navy-700 to-navy-900 py-20 text-white lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <h2 className="section-title max-w-3xl font-semibold">
          Um caminho claro, <span className="font-light">sem juridiquês.</span>
        </h2>

        <AnimatedContent stagger={0.12} distance={32} duration={0.8} className="mt-14">
        <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative lg:pr-6">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold-400/60 text-sm font-semibold text-gold-300">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {i < STEPS.length - 1 && <span aria-hidden="true" className="hidden h-px flex-1 bg-gradient-to-r from-gold-400/50 to-transparent lg:block" />}
              </div>
              <h3 className="mt-6 text-xl font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-white/75">{s.text}</p>
            </li>
          ))}
        </ol>
        </AnimatedContent>
      </div>
    </section>
  )
}
