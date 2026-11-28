import { useEffect, useState } from 'react'
import { Menu, X, MessageCircle } from 'lucide-react'
import { NAV, WHATSAPP } from '../data'
import monograma from '../assets/monograma.png'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'bg-navy-950/90 shadow-[0_1px_0_rgba(217,183,95,.25)] backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-gold-400 focus:px-3 focus:py-2 focus:text-navy-950">
        Pular para o conteúdo
      </a>
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 lg:px-8">
        <a href="#topo" className="flex items-center gap-3" aria-label="Ribeiro & Silva Advocacia, início">
          <img src={monograma} alt="" className="h-10 w-auto" width="42" height="40" />
          <span className="leading-none">
            <span className="block text-[15px] font-semibold tracking-[0.04em] text-white">Ribeiro &amp; Silva</span>
            <span className="mt-1 block text-[10px] font-medium tracking-[0.42em] text-gold-300">ADVOCACIA</span>
          </span>
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="text-sm font-medium text-white/80 transition hover:text-gold-300">
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-gold hidden !min-h-[44px] !px-5 !text-sm sm:inline-flex">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Falar no WhatsApp
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="menu-mobile" aria-label="Menu móvel" className="border-t border-white/10 px-5 pb-6 pt-2 lg:hidden">
          <ul className="flex flex-col">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} onClick={() => setOpen(false)} className="block border-b border-white/10 py-4 text-base font-medium text-white">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-gold mt-5 w-full">
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            Falar no WhatsApp
          </a>
        </nav>
      )}
    </header>
  )
}
