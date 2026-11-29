import { Clock, MapPin, Phone, MessageCircle, ArrowUpRight } from 'lucide-react'
import { ADDRESS_LINES, INSTAGRAM, INSTAGRAM_HANDLE, MAPS_LINK, MAP_EMBED, PHONE_HREF, PHONE_LABEL, WHATSAPP } from '../data'
import { InstagramIcon } from './Icons'
import OpenStatus, { useStatus } from './OpenStatus'
import AnimatedContent from './AnimatedContent'

const Row = ({ icon: Icon, title, children }) => (
  <div className="flex gap-4">
    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy-900 text-gold-300">
      <Icon className="h-5 w-5" aria-hidden="true" />
    </span>
    <div>
      <p className="font-semibold">{title}</p>
      <div className="mt-1 text-[15px] leading-relaxed text-ink/75">{children}</div>
    </div>
  </div>
)

export default function Contact() {
  const status = useStatus()
  const rows = [
    { label: 'Segunda a sexta', time: '10h às 18h', today: status.day >= 1 && status.day <= 5 },
    { label: 'Sábado', time: 'Fechado', today: status.day === 6 },
    { label: 'Domingo', time: 'Fechado', today: status.day === 0 },
  ]
  return (
    <section id="contato" className="bg-mist py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-12 lg:gap-14 lg:px-8">
        <AnimatedContent stagger={0.12} distance={40} className="lg:col-span-5">
          <h2 className="section-title font-semibold">
            Venha conversar
            <span className="block font-light text-ink/80">ou fale de onde estiver.</span>
          </h2>
          <div className="mt-10 space-y-7">
            <Row icon={MapPin} title="Escritório em Osasco">
              {ADDRESS_LINES.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
              <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 font-semibold text-navy-700 underline decoration-gold-500 decoration-2 underline-offset-4">
                Abrir no Google Maps <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Row>
            <Row icon={Phone} title="Telefone e WhatsApp">
              <a href={PHONE_HREF} className="font-medium text-ink hover:text-navy-700">{PHONE_LABEL}</a>
              <span className="block">Agendamentos pelo WhatsApp.</span>
            </Row>
            <Row icon={Clock} title="Horário de atendimento">
              <div id="horarios" className="scroll-mt-24">
                <OpenStatus className="!text-ink !border-navy-900/15 !bg-white" />
                <ul className="mt-3 max-w-xs space-y-1.5">
                  {rows.map((r) => (
                    <li key={r.label} aria-current={r.today ? 'date' : undefined} className={`flex justify-between gap-6 rounded-md px-2 py-1 ${r.today ? 'bg-navy-900 text-white' : ''}`}>
                      <span>{r.label}</span>
                      <span className="font-medium">{r.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Row>
            <Row icon={InstagramIcon} title="Instagram">
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="font-medium text-ink hover:text-navy-700">{INSTAGRAM_HANDLE}</a>
            </Row>
          </div>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-gold mt-10">
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            Chamar no WhatsApp
          </a>
        </AnimatedContent>

        <AnimatedContent distance={60} duration={1} className="lg:col-span-7">
        <div className="h-full overflow-hidden rounded-[28px] border border-navy-900/10 bg-white shadow-card">
          <iframe
            title="Mapa: Ribeiro & Silva Advocacia, Av. João de Andrade, 1824, Osasco"
            src={MAP_EMBED}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[360px] w-full border-0 lg:h-full lg:min-h-[480px]"
          />
        </div>
        </AnimatedContent>
      </div>
    </section>
  )
}
