import { useTranslations } from 'next-intl'
import { SectionReveal } from '@/components/ui/SectionReveal'

interface StatItem { num: string; label: string }
interface TeamMember { name: string; role: string }

export function About() {
  const t    = useTranslations('about')
  const stats = t.raw('stats') as StatItem[]
  const team  = t.raw('team') as TeamMember[]
  const STAT_COLORS = ['text-violet', 'text-neon', 'text-white', 'text-white']

  return (
    <section id="about" className="px-[5vw] py-24 bg-surface">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        {/* Text */}
        <div>
          <SectionReveal>
            <p className="flex items-center gap-2.5 text-[0.68rem] font-bold font-mono tracking-[0.14em] uppercase text-violet mb-4">
              <span className="w-6 h-[1px] bg-violet" />
              {t('label')}
            </p>
          </SectionReveal>

          <SectionReveal delay={80}>
            <h2
              className="font-bold tracking-[-0.04em] leading-[1.1] mb-6"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)' }}
            >
              {t('headline1')}<br />{t('headline2')}
            </h2>
          </SectionReveal>

          <SectionReveal delay={140}>
            <p className="text-[0.92rem] text-muted leading-[1.7] mb-4">{t('p1')}</p>
            <p className="text-[0.92rem] text-muted leading-[1.7] mb-4">{t('p2')}</p>
            <p className="text-[0.92rem] text-muted leading-[1.7]">{t('p3')}</p>
          </SectionReveal>

          {/* Stats */}
          <SectionReveal delay={220}>
            <div className="grid grid-cols-2 gap-4 mt-10">
              {stats.map((s, i) => (
                <div
                  key={i}
                  className="p-5 bg-elevated rounded-xl border border-white/[0.06]"
                >
                  <div className={`text-[2rem] font-bold tracking-[-0.04em] ${STAT_COLORS[i]}`}>
                    {s.num}
                  </div>
                  <div className="text-[0.72rem] text-muted mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </SectionReveal>

          <SectionReveal delay={300}>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 mt-8 px-7 py-3.5 bg-violet rounded-[10px] text-[0.92rem] font-semibold text-white hover:opacity-85 hover:-translate-y-0.5 transition-all duration-200"
            >
              {t('cta')} ↗
            </a>
          </SectionReveal>
        </div>

        {/* Team cards */}
        <SectionReveal delay={200} className="hidden lg:grid grid-cols-2 gap-3">
          {team.map((member, i) => (
            <div
              key={i}
              className="relative bg-elevated rounded-xl border border-white/[0.06] overflow-hidden flex flex-col justify-end p-4"
              style={{ aspectRatio: '3/4', marginTop: i % 2 === 1 ? '32px' : '0' }}
            >
              {/* BG placeholder */}
              <div className="absolute inset-0 flex items-center justify-center text-[3rem] opacity-[0.06]">
                {['👨‍💻', '🎨', '⚙️', '📱'][i]}
              </div>
              {/* Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-void/80 via-transparent" />
              <div className="relative">
                <div className="text-[0.88rem] font-bold">{member.name}</div>
                <div className="text-[0.7rem] text-muted mt-0.5">{member.role}</div>
              </div>
            </div>
          ))}
        </SectionReveal>
      </div>
    </section>
  )
}
