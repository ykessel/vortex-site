'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { SectionReveal } from '@/components/ui/SectionReveal'

interface PortfolioItem {
  cat: string
  title: string
  desc: string
  kpis: string[]
  tag: string
  size: 'large' | 'normal'
}

const GRADIENTS = [
  'linear-gradient(135deg, #0D0D1A 0%, #1a0d3a 50%, #0D0D1A 100%)',
  'linear-gradient(135deg, #0a1a0a 0%, #0d2a1a 50%, #0a1a0a 100%)',
  'linear-gradient(135deg, #1a0a0a 0%, #2a1a0d 50%, #1a0a0a 100%)',
]

export function Portfolio() {
  const t       = useTranslations('portfolio')
  const filters = t.raw('filters') as string[]
  const items   = t.raw('items') as PortfolioItem[]

  const [active, setActive] = useState(filters[0])

  const visible = active === filters[0]
    ? items
    : items.filter((item) => item.tag === active || item.tag === active.toLowerCase())

  return (
    <section id="portfolio" className="px-[5vw] py-24 bg-void">
      <SectionReveal>
        <p className="flex items-center gap-2.5 text-[0.68rem] font-bold font-mono tracking-[0.14em] uppercase text-violet mb-4">
          <span className="w-6 h-[1px] bg-violet" />
          {t('label')}
        </p>
      </SectionReveal>

      <SectionReveal delay={80}>
        <h2
          className="font-bold tracking-[-0.04em] leading-[1.1] mb-5"
          style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)' }}
        >
          {t('headline1')}<br />{t('headline2')}
        </h2>
      </SectionReveal>

      <SectionReveal delay={160}>
        <p className="text-[1.05rem] text-muted leading-relaxed max-w-xl mb-12">
          {t('sub')}
        </p>
      </SectionReveal>

      {/* Filters */}
      <SectionReveal delay={200}>
        <div className="flex flex-wrap gap-2 mb-12">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`px-4 py-1.5 rounded-full text-[0.75rem] font-semibold border transition-all duration-200 ${
                active === f
                  ? 'bg-violet border-violet text-white'
                  : 'bg-transparent border-white/[0.08] text-muted hover:border-white/30 hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </SectionReveal>

      {/* Grid */}
      <SectionReveal delay={240}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {visible.map((item, i) => (
            <div
              key={item.title}
              className={`group rounded-2xl overflow-hidden bg-surface border border-white/[0.06] hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(108,71,255,0.18)] transition-all duration-300 ${
                item.size === 'large' ? 'md:col-span-2' : ''
              }`}
            >
              {/* Image area */}
              <div
                className="relative overflow-hidden"
                style={{ aspectRatio: item.size === 'large' ? '21/9' : '16/9' }}
              >
                <div
                  className="absolute inset-0 group-hover:scale-105 transition-transform duration-500"
                  style={{ background: GRADIENTS[i % GRADIENTS.length] }}
                />
                {/* Placeholder label */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-[3rem] font-bold tracking-tight opacity-10">0{i + 1}</span>
                </div>
                {/* KPI overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-void/90 via-transparent flex flex-col justify-end p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex gap-4 flex-wrap">
                    {item.kpis.map((kpi) => (
                      <span key={kpi} className="text-[0.68rem] font-bold font-mono text-neon">
                        {kpi}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Meta */}
              <div className="p-5">
                <p className="text-[0.62rem] font-bold font-mono tracking-[0.1em] uppercase text-violet mb-1.5">
                  {item.cat}
                </p>
                <h3 className="text-[1.1rem] font-bold mb-1.5">{item.title}</h3>
                <p className="text-[0.78rem] text-muted leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </SectionReveal>

      {/* CTA */}
      <SectionReveal delay={320} className="text-center mt-12">
        <a
          href="#"
          className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/10 rounded-[10px] text-[0.92rem] font-semibold text-white hover:border-violet hover:text-violet transition-all duration-200"
        >
          {t('ctaFinal')} →
        </a>
      </SectionReveal>
    </section>
  )
}
