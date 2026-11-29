import { MessageCircle } from 'lucide-react'
import { WHATSAPP } from '../data'
import foto from '../assets/dra-simone-notebook.jpg'
import AnimatedContent from './AnimatedContent'

const STATS = [
  { v: '5,0', l: 'Nota no Google' },
  { v: '44', l: 'Avaliações de clientes' },
  { v: '4', l: 'Áreas de atuação' },
  { v: 'Brasil', l: 'Atendimento em todo o país' },
]

export default function About() {
  return (
    <section id="sobre" className="bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <AnimatedContent direction="horizontal" reverse distance={90} duration={1} blur={6} className="lg:col-span-6">
        <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-navy-600 to-navy-900 shadow-card">
          <div className="grid sm:grid-cols-5">
            <div className="relative sm:col-span-2">
              <img
                src={foto}
                alt="Dra. Simone trabalhando no notebook em seu escritório"
                loading="lazy"
                width="610"
                height="797"
                className="h-full max-h-[360px] w-full object-cover object-[50%_22%] sm:max-h-none"
              />
            </div>
            <div className="flex flex-col justify-center p-7 text-white sm:col-span-3">
              <p className="text-lg font-semibold leading-snug">Dra. Simone</p>
              <p className="mt-1 text-sm text-gold-300">Advogada e fundadora</p>
              <p className="mt-4 text-[15px] leading-relaxed text-white/80">
                Quem passa pelo escritório destaca a atenção, a paciência para explicar cada etapa e a seriedade com que cada caso é conduzido.
              </p>
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-px border-t border-white/15 bg-white/10 sm:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.l} className="bg-navy-900/60 px-5 py-6">
                <dt className="sr-only">{s.l}</dt>
                <dd>
                  <span className="gold-text block text-3xl font-semibold tracking-tight">{s.v}</span>
                  <span className="mt-1 block text-[13px] leading-snug text-white/70">{s.l}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        </AnimatedContent>

        <AnimatedContent stagger={0.12} distance={40} className="lg:col-span-6">
          <h2 className="section-title font-semibold">
            Um escritório onde você sai com o coração tranquilo.
          </h2>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-ink/75">
            A Ribeiro &amp; Silva atende pessoas e famílias em questões trabalhistas, previdenciárias, cíveis e de família. Cada caso começa com uma conversa franca: você entende sua situação, seus direitos e o que esperar do processo.
          </p>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-ink/75">
            O atendimento é presencial em Osasco e remoto para todo o Brasil, com acompanhamento próximo até o fim.
          </p>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-navy mt-8">
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            Conversar com a Dra. Simone
          </a>
        </AnimatedContent>
      </div>
    </section>
  )
}
