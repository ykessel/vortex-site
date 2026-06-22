import { useTranslations } from 'next-intl'
import { SectionReveal } from '@/components/ui/SectionReveal'

interface Step { num: string; name: string; time: string; desc: string }

export function Process() {
  const t     = useTranslations('process')
  const steps = t.raw('steps') as Step[]

  return (
    <section id="process" className="px-[5vw] py-24 bg-void">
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
        <p className="text-[1.05rem] text-muted leading-relaxed max-w-xl mb-16">
          {t('sub')}
        </p>
      </SectionReveal>

      {/* Steps */}
      <div className="flex flex-col">
        {steps.map((step, i) => (
          <SectionReveal key={step.num} delay={200 + i * 80}>
            <div className="grid grid-cols-[80px_1fr] gap-8 py-9 border-b border-white/[0.06] last:border-b-0">
              {/* Number column */}
              <div className="flex flex-col items-center pt-1">
                <span className="text-[0.68rem] font-bold font-mono text-violet mb-3">
                  {step.num}
                </span>
                {i < steps.length - 1 && (
                  <div className="w-[1px] flex-1 bg-white/[0.06]" />
                )}
              </div>

              {/* Content */}
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <h3 className="text-[1.25rem] font-bold">{step.name}</h3>
                  <span className="text-[0.65rem] font-bold font-mono px-3 py-1 rounded-full bg-violet/[0.12] border border-violet/30 text-violet">
                    {step.time}
                  </span>
                </div>
                <p className="text-[0.88rem] text-muted leading-[1.65]">{step.desc}</p>
              </div>
            </div>
          </SectionReveal>
        ))}
      </div>

      <SectionReveal delay={600} className="mt-12">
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
