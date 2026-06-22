import { useTranslations } from 'next-intl'

const serviceHrefs = ['#services', '#services', '#services', '#services', '#services', '#services']
const companyHrefs = ['#about', '#portfolio', '#', '#process', '#contact']
const legalHrefs   = ['#', '#', '#']

export function Footer() {
  const t  = useTranslations('footer')
  const tN = useTranslations()

  const serviceLinks = (t.raw('cols.services.links') as string[])
  const companyLinks = (t.raw('cols.company.links') as string[])
  const legalLinks   = (t.raw('cols.legal.links') as string[])

  return (
    <footer className="bg-void border-t border-white/[0.06] px-[5vw] pt-16 pb-9">
      {/* Top grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        {/* Brand */}
        <div className="lg:col-span-1">
          <div className="text-[1.6rem] font-extrabold tracking-[-0.05em] mb-3">
            Vortex<span className="text-neon">.</span>
          </div>
          <p className="text-[0.82rem] text-muted leading-relaxed max-w-[260px] mb-5">
            {t('tagline')}
          </p>
          <div className="flex gap-2.5">
            {['in', 'ig', 'gh', 'be'].map((s) => (
              <a
                key={s}
                href="#"
                className="w-9 h-9 rounded-[8px] bg-surface border border-white/[0.08] flex items-center justify-center text-[0.75rem] font-bold text-muted hover:border-violet hover:text-violet transition-all duration-200"
              >
                {s}
              </a>
            ))}
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-[0.72rem] font-bold uppercase tracking-[0.08em] text-white mb-4">
            {t('cols.services.title')}
          </h4>
          <ul className="flex flex-col gap-2.5">
            {serviceLinks.map((link, i) => (
              <li key={i}>
                <a href={serviceHrefs[i] || '#'} className="text-[0.8rem] text-muted hover:text-white transition-colors duration-200">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="text-[0.72rem] font-bold uppercase tracking-[0.08em] text-white mb-4">
            {t('cols.company.title')}
          </h4>
          <ul className="flex flex-col gap-2.5">
            {companyLinks.map((link, i) => (
              <li key={i}>
                <a href={companyHrefs[i] || '#'} className="text-[0.8rem] text-muted hover:text-white transition-colors duration-200">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h4 className="text-[0.72rem] font-bold uppercase tracking-[0.08em] text-white mb-4">
            {t('cols.legal.title')}
          </h4>
          <ul className="flex flex-col gap-2.5">
            {legalLinks.map((link, i) => (
              <li key={i}>
                <a href={legalHrefs[i] || '#'} className="text-[0.8rem] text-muted hover:text-white transition-colors duration-200">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-7 border-t border-white/[0.06]">
        <p className="text-[0.72rem] text-muted">{t('copyright')}</p>
        <div className="flex gap-2">
          <a href="/" className="text-[0.68rem] font-mono font-bold px-2.5 py-1 rounded border border-violet text-violet">PT</a>
          <a href="/en" className="text-[0.68rem] font-mono font-bold px-2.5 py-1 rounded border border-white/10 text-muted hover:border-white/30 transition-colors">EN</a>
        </div>
      </div>
    </footer>
  )
}
