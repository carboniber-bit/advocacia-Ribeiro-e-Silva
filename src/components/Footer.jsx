import { MessageCircle } from 'lucide-react'
import { INSTAGRAM, INSTAGRAM_HANDLE, NAV, PHONE_HREF, PHONE_LABEL, WHATSAPP } from '../data'
import { InstagramIcon } from './Icons'
import logo from '../assets/logo-completo.png'
import AnimatedContent from './AnimatedContent'

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white">
      <AnimatedContent stagger={0.15} distance={40} className="mx-auto max-w-7xl px-5 py-20 text-center lg:px-8">
        <h2 className="mx-auto max-w-3xl text-[2rem] font-semibold leading-[1.12] tracking-[-0.02em] sm:text-5xl">
          Seu caso merece <span className="font-light">atenção desde a primeira conversa.</span>
        </h2>
        <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-gold mt-10">
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          Falar com a Dra. Simone
        </a>
      </AnimatedContent>

      <div className="border-t border-gold-400/20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-12 lg:px-8">
          <div className="md:col-span-5">
            <img src={logo} alt="Ribeiro & Silva Advocacia" width="840" height="440" loading="lazy" className="h-auto w-56" />
          </div>
          <nav aria-label="Rodapé" className="md:col-span-3">
            <p className="font-semibold">Navegação</p>
            <ul className="mt-4 space-y-3 text-[15px] text-white/70">
              {NAV.map((n) => (
                <li key={n.href}><a href={n.href} className="hover:text-gold-300">{n.label}</a></li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-4">
            <p className="font-semibold">Contato</p>
            <ul className="mt-4 space-y-3 text-[15px] text-white/70">
              <li>Av. João de Andrade, 1824 – Sala 01<br />Santo Antônio, Osasco – SP</li>
              <li><a href={PHONE_HREF} className="hover:text-gold-300">{PHONE_LABEL}</a></li>
              <li>
                <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-gold-300">
                  <InstagramIcon className="h-4 w-4" /> {INSTAGRAM_HANDLE}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-[13px] text-white/50 lg:flex-row lg:justify-between lg:px-8">
            <p>© {new Date().getFullYear()} Ribeiro &amp; Silva Advocacia. Todos os direitos reservados.</p>
            <p>Conteúdo informativo, sem promessa de resultado. Cada caso é analisado individualmente.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
