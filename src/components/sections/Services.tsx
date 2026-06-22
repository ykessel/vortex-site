import { useTranslations } from 'next-intl'
import { SectionReveal } from '@/components/ui/SectionReveal'

interface ServiceItem {
  icon: string
  title: string
  desc: string
  tags: string[]
}

export function Services() {
  const t     = useTranslations('services')
  const items = t.raw('items') as ServiceItem[]

  return (
    <section id="services" className="px-[5vw] py-24 bg-surface">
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
        <p className="text-[1.05rem] text-muted leading-relaxed max-w-xl mb-14">
          {t('sub')}
        </p>
      </SectionReveal>

      {/* Grid */}
      <SectionReveal delay={200}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-white/[0.06] border border-white/[0.06] rounded-2xl overflow-hidden">
          {items.map((item, i) => (
            <div
              key={i}
              className="group relative bg-surface hover:bg-elevated p-8 transition-colors duration-250 overflow-hidden"
            >
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-violet/[0.06] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              {/* Arrow */}
              <span className="absolute top-7 right-7 text-violet opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 text-lg">
                ↗
              </span>

              {/* Icon */}
              <div className="w-11 h-11 rounded-[10px] bg-violet/[0.12] border border-violet/25 flex items-center justify-center text-[1.2rem] mb-5">
                {item.icon}
              </div>

              <h3 className="text-[1.05rem] font-bold mb-2.5">{item.title}</h3>
              <p className="text-[0.82rem] text-muted leading-relaxed mb-4">{item.desc}</p>

              <div className="flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[0.6rem] font-mono px-2 py-0.5 rounded bg-void border border-white/[0.06] text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </SectionReveal>

      {/* CTA */}
      <SectionReveal delay={280} className="text-center mt-12">
        <a
          href="#contact"
          className="inline-flex items-center gap-2 px-7 py-3.5 bg-violet rounded-[10px] text-[0.92rem] font-semibold text-white hover:opacity-85 hover:-translate-y-0.5 transition-all duration-200"
        >
          {t('cta')} ↗
        </a>
      </SectionReveal>
    </section>
  )
}
