import { useEffect, useMemo, useRef, useState } from 'react'
import { Monitor, MessageCircle } from 'lucide-react'
import brazil from '@svg-maps/brazil'
import AnimatedContent from './AnimatedContent'
import { WHATSAPP } from '../data'

const ORIGIN = 'sp'

export default function DigitalReach() {
  const svgRef = useRef(null)
  const [geo, setGeo] = useState(null)
  const [inView, setInView] = useState(false)
  const states = useMemo(() => brazil.locations, [])

  // calcula o centro de cada estado para traçar as linhas
  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return
    const centers = {}
    svg.querySelectorAll('[data-top]').forEach((p) => {
      const b = p.getBBox()
      centers[p.dataset.top] = [b.x + b.width / 2, b.y + b.height / 2]
    })
    setGeo(centers)
  }, [])

  useEffect(() => {
    const el = svgRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return setInView(true)
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setInView(true), io.disconnect()), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const origin = geo?.[ORIGIN] ? [geo[ORIGIN][0] + 6, geo[ORIGIN][1] + 4] : null
  const lines = geo && origin
    ? Object.entries(geo).filter(([id]) => id !== ORIGIN).map(([id, [x, y]], i) => {
        const [ox, oy] = origin
        const mx = (ox + x) / 2, my = (oy + y) / 2
        const dx = x - ox, dy = y - oy
        const len = Math.hypot(dx, dy) || 1
        const bend = Math.min(len * 0.22, 60)
        const cx = mx + (-dy / len) * bend, cy = my + (dx / len) * bend - 10
        return { id, x, y, d: `M${ox},${oy} Q${cx},${cy} ${x},${y}`, delay: 0.05 * i }
      })
    : []

  return (
    <section id="alcance" className="relative overflow-hidden bg-navy-950 py-20 text-white lg:py-28">
      <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(50% 55% at 72% 50%, rgba(46,65,154,.35), transparent 70%)' }} />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-12 lg:gap-8 lg:px-8">
        <div className="lg:col-span-5">
          <AnimatedContent stagger={0.12} distance={40} duration={0.9} className="space-y-7">
            <h2 className="section-title font-semibold">
              De Osasco para o Brasil
              <span className="block font-light text-white/90">com a mesma proximidade.</span>
            </h2>
            <p className="max-w-md text-[17px] leading-relaxed text-white/75">
              Onde você estiver, conte com orientação jurídica clara. O escritório fica em Osasco (SP) e atende online clientes de todos os estados.
            </p>
            <dl className="grid gap-6 border-t border-white/15 pt-6 sm:grid-cols-2">
              <div>
                <dt className="flex items-center gap-2 font-semibold"><Monitor className="h-5 w-5 text-gold-400" aria-hidden="true" />Atendimento online</dt>
                <dd className="mt-1 text-[15px] text-white/70">Em todos os estados brasileiros</dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 font-semibold"><MessageCircle className="h-5 w-5 text-gold-400" aria-hidden="true" />Conversa direta</dt>
                <dd className="mt-1 text-[15px] text-white/70">Pelo WhatsApp do escritório</dd>
              </div>
            </dl>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-gold">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Falar com a Dra. Simone
            </a>
          </AnimatedContent>
        </div>

        <div className="lg:col-span-7">
          <svg ref={svgRef} viewBox={brazil.viewBox} role="img" aria-label="Mapa do Brasil com linhas partindo de Osasco, em São Paulo, para todos os estados" className="mx-auto w-full max-w-[600px] overflow-visible">
            <defs>
              <linearGradient id="gold-fill" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#f3e3b3" />
                <stop offset="0.55" stopColor="#d9b75f" />
                <stop offset="1" stopColor="#b88a2e" />
              </linearGradient>
              <filter id="map-shadow" x="-10%" y="-10%" width="130%" height="130%">
                <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#000" floodOpacity=".5" />
              </filter>
            </defs>
            <g filter="url(#map-shadow)">
              {states.map((s) => (
                <path key={`b-${s.id}`} d={s.path} fill="#7a5c1f" transform="translate(4 6)" />
              ))}
            </g>
            <g>
              {states.map((s) => (
                <path key={s.id} data-top={s.id} d={s.path} fill="url(#gold-fill)" stroke="#8a6d2c" strokeWidth=".8" strokeLinejoin="round">
                  <title>{s.name}</title>
                </path>
              ))}
            </g>
            <g fill="none" stroke="#fff6dc" strokeWidth="1.1" strokeLinecap="round" opacity=".85">
              {lines.map((l) => (
                <path key={l.id} d={l.d} pathLength="1" className="map-line" style={{ strokeDasharray: 1, strokeDashoffset: inView ? 0 : 1, transition: `stroke-dashoffset 1.4s cubic-bezier(.4,.1,.2,1) ${l.delay}s` }} />
              ))}
            </g>
            <g fill="#fff6dc">
              {lines.map((l) => (
                <circle key={l.id} cx={l.x} cy={l.y} r="2.4" style={{ opacity: inView ? 1 : 0, transition: `opacity .4s ${l.delay + 1.2}s` }} />
              ))}
            </g>
            {origin && (
              <g>
                <circle cx={origin[0]} cy={origin[1]} r="9" fill="#fff6dc" opacity=".55" />
                <circle cx={origin[0]} cy={origin[1]} r="5" fill="#0a1030" stroke="#fff6dc" strokeWidth="2" />
                <path d={`M${origin[0] + 6},${origin[1] + 7} L${origin[0] + 40},${origin[1] + 40} L${origin[0] + 150},${origin[1] + 40}`} fill="none" stroke="#f3e3b3" strokeWidth="1" />
                <text x={origin[0] + 46} y={origin[1] + 60} fill="#f3e3b3" fontSize="15" fontWeight="500" fontFamily="'Montserrat Variable', sans-serif">Osasco / SP</text>
              </g>
            )}
          </svg>
        </div>
      </div>
    </section>
  )
}
