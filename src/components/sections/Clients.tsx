'use client'

import { useTranslations } from 'next-intl'

export function Clients() {
  const t     = useTranslations('clients')
  const logos = t.raw('list') as string[]
  // Duplicate for seamless marquee
  const doubled = [...logos, ...logos]

  return (
    <div className="overflow-hidden border-t border-b border-white/[0.06] py-9 px-[5vw]">
      <p className="text-center text-[0.65rem] font-mono tracking-[0.12em] uppercase text-muted mb-6">
        {t('label')}
      </p>
      <div className="overflow-hidden">
        <div
          className="flex gap-16 items-center w-max"
          style={{ animation: 'marquee 24s linear infinite' }}
        >
          {doubled.map((logo, i) => (
            <span
              key={i}
              className="text-[0.95rem] font-bold text-muted tracking-[-0.01em] whitespace-nowrap opacity-40 hover:opacity-90 transition-opacity duration-200"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
      <style jsx global>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  )
}
