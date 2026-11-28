import { useEffect, useState } from 'react'
import { CLOSE_MIN, OPEN_DAYS, OPEN_MIN, TZ } from '../data'

const DAYS = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }

export function getStatus(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: TZ, weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(date)
  const get = (t) => parts.find((p) => p.type === t).value
  const day = DAYS[get('weekday')]
  const min = Number(get('hour')) * 60 + Number(get('minute'))
  const workday = OPEN_DAYS.includes(day)

  if (workday && min >= OPEN_MIN && min < CLOSE_MIN) {
    return { day, open: true, label: 'Aberto agora', detail: `fecha às ${CLOSE_MIN / 60}h` }
  }
  let detail
  if (workday && min < OPEN_MIN) detail = `abre hoje às ${OPEN_MIN / 60}h`
  else if (day >= 1 && day <= 4) detail = `abre amanhã às ${OPEN_MIN / 60}h`
  else detail = `abre segunda às ${OPEN_MIN / 60}h`
  return { day, open: false, label: 'Fechado', detail }
}

export function useStatus() {
  const [s, setS] = useState(() => getStatus())
  useEffect(() => {
    const id = setInterval(() => setS(getStatus()), 30000)
    return () => clearInterval(id)
  }, [])
  return s
}

export default function OpenStatus({ className = '' }) {
  const s = useStatus()
  return (
    <a
      href="#horarios"
      className={`inline-flex min-h-[36px] items-center gap-2.5 rounded-full border py-1.5 pl-3 pr-4 text-[13px] font-medium transition hover:brightness-110 ${
        s.open ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-100' : 'border-rose-400/40 bg-rose-400/10 text-rose-100'
      } ${className}`}
      aria-label={`${s.label}, ${s.detail}. Ver horários`}
    >
      <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
        {s.open && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />}
        <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${s.open ? 'bg-emerald-400' : 'bg-rose-400'}`} />
      </span>
      <span>
        <strong className="font-semibold">{s.label}</strong> · {s.detail}
      </span>
    </a>
  )
}
