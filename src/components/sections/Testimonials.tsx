import { useTranslations } from 'next-intl'
import { SectionReveal } from '@/components/ui/SectionReveal'

interface TestimonialItem {
  quote: string
  highlight: string
  name: string
  role: string
  country: string
  initial: string
}

export function Testimonials() {
  const t     = useTranslations('testimonials')
  const items = t.raw('items') as TestimonialItem[]

  function renderQuote(quote: string, highlight: string) {
    if (!highlight) return <span className="text-muted italic">&ldquo;{quote}&rdquo;</span>
    const parts = quote.split(highlight)
    return (
      <span className="text-muted italic">
        &ldquo;
        {parts.map((part, i) => (
          <span key={i}>
            {part}
            {i < parts.length - 1 && (
              <span className="text-white not-italic font-semibold">{highlight}</span>
            )}
          </span>
        ))}
        &rdquo;
      </span>
    )
  }

  return (
    <section id="testimonials" className="px-[5vw] py-24 bg-surface">
      <SectionReveal>
        <p className="flex items-center gap-2.5 text-[0.68rem] font-bold font-mono tracking-[0.14em] uppercase text-violet mb-4">
          <span className="w-6 h-[1px] bg-violet" />
          {t('label')}
        </p>
      </SectionReveal>

      <SectionReveal delay={80}>
        <h2
          className="font-bold tracking-[-0.04em] leading-[1.1] mb-14"
          style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)' }}
        >
          {t('headline1')}<br />{t('headline2')}
        </h2>
      </SectionReveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {items.map((item, i) => (
          <SectionReveal key={i} delay={160 + i * 100}>
            <div className="h-full bg-elevated rounded-2xl p-7 border border-white/[0.06] hover:border-violet/40 hover:-translate-y-0.5 transition-all duration-200">
              {/* Stars */}
              <div className="text-[#FFD700] text-[0.85rem] mb-4 tracking-wider">★★★★★</div>

              {/* Quote */}
              <p className="text-[0.88rem] leading-[1.7] mb-6">
                {renderQuote(item.quote, item.highlight)}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-violet/[0.12] border border-violet/30 flex items-center justify-center text-[0.9rem] font-bold font-mono text-violet flex-shrink-0">
                  {item.initial}
                </div>
                <div>
                  <div className="text-[0.82rem] font-bold">{item.name}</div>
                  <div className="text-[0.7rem] text-muted">{item.role}</div>
                </div>
              </div>
            </div>
          </SectionReveal>
        ))}
      </div>
    </section>
  )
}
