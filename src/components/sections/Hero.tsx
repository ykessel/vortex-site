'use client'

import { useEffect, useRef } from 'react'
import { useTranslations } from 'next-intl'

export function Hero() {
  const t    = useTranslations('hero')
  const tSt  = useTranslations('hero.stats')
  const heroRef = useRef<HTMLElement>(null)

  // Subtle parallax on orbs
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const el = heroRef.current
      if (!el) return
      const { clientX, clientY } = e
      const cx = window.innerWidth  / 2
      const cy = window.innerHeight / 2
      const dx = (clientX - cx) / cx
      const dy = (clientY - cy) / cy
      el.querySelectorAll<HTMLElement>('.hero-orb').forEach((orb, i) => {
        const strength = (i + 1) * 18
        orb.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`
      })
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  const stats = [
    { num: tSt('projects'),   label: tSt('projectsLabel') },
    { num: tSt('clients'),    label: tSt('clientsLabel') },
    { num: tSt('onTime'),     label: tSt('onTimeLabel') },
    { num: tSt('years'),      label: tSt('yearsLabel') },
  ]

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden px-[5vw] pb-20 pt-32"
    >
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div
          className="hero-orb absolute rounded-full opacity-40 transition-transform duration-700 ease-out"
          style={{
            width: 600, height: 600,
            background: '#6C47FF',
            filter: 'blur(80px)',
            top: -200, right: -100,
            animation: 'drift1 8s ease-in-out infinite alternate',
          }}
        />
        <div
          className="hero-orb absolute rounded-full opacity-20 transition-transform duration-700 ease-out"
          style={{
            width: 400, height: 400,
            background: '#00FFB2',
            filter: 'blur(80px)',
            bottom: -100, left: '10%',
            animation: 'drift2 10s ease-in-out infinite alternate',
          }}
        />
        {/* Grid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
            maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-7 text-[0.72rem] font-bold font-mono text-neon"
          style={{
            background: 'rgba(0,255,178,0.1)',
            border: '1px solid rgba(0,255,178,0.2)',
            animation: 'fadeUp 0.8s ease 1.5s both',
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-neon animate-pulse-dot" />
          {t('badge')}
        </div>

        {/* Headline */}
        <h1
          className="font-bold leading-[1.0] tracking-[-0.05em] mb-6"
          style={{
            fontSize: 'clamp(3rem, 7vw, 6rem)',
            animation: 'fadeUp 0.8s ease 1.7s both',
          }}
        >
          {t('headline1')}{' '}
          <span className="text-violet">{t('headline2')}</span>
          <br />
          {t('headline3')}
        </h1>

        {/* Sub */}
        <p
          className="text-muted max-w-2xl leading-[1.65] mb-10"
          style={{
            fontSize: 'clamp(1rem, 1.8vw, 1.2rem)',
            animation: 'fadeUp 0.8s ease 1.9s both',
          }}
        >
          {t('sub')}
        </p>

        {/* CTAs */}
        <div
          className="flex flex-wrap gap-3.5 mb-16"
          style={{ animation: 'fadeUp 0.8s ease 2.1s both' }}
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-violet rounded-[10px] text-[0.92rem] font-semibold text-white border border-violet hover:bg-transparent hover:text-violet hover:-translate-y-0.5 transition-all duration-200"
          >
            {t('ctaPrimary')}
          </a>
          <a
            href="#portfolio"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-transparent rounded-[10px] text-[0.92rem] font-semibold text-white border border-white/10 hover:border-white hover:-translate-y-0.5 transition-all duration-200"
          >
            {t('ctaSecondary')}
          </a>
        </div>

        {/* Stats */}
        <div
          className="flex flex-wrap gap-10 pt-10 border-t border-white/[0.08]"
          style={{ animation: 'fadeUp 0.8s ease 2.3s both' }}
        >
          {stats.map((s) => (
            <div key={s.label}>
              <div
                className="font-bold leading-none tracking-[-0.04em] mb-1"
                style={{
                  fontSize: '2rem',
                  background: 'linear-gradient(135deg, #ffffff, #8B8B9E)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {s.num}
              </div>
              <div className="text-[0.72rem] font-medium text-muted">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-9 left-[5vw] flex items-center gap-2.5 text-[0.68rem] font-mono text-muted tracking-[0.12em]"
        style={{ animation: 'fadeUp 0.8s ease 2.5s both' }}
      >
        <div className="relative w-10 h-[1px] bg-muted overflow-hidden">
          <div
            className="absolute top-0 h-full bg-violet"
            style={{ left: '-100%', width: '100%', animation: 'scanLine 2s ease infinite' }}
          />
        </div>
        {t('scrollLabel')}
      </div>

      <style jsx global>{`
        @keyframes drift1 {
          from { transform: translate(0,0) scale(1); }
          to   { transform: translate(-40px,40px) scale(1.1); }
        }
        @keyframes drift2 {
          from { transform: translate(0,0); }
          to   { transform: translate(30px,-30px); }
        }
        @keyframes fadeUp {
          from { opacity:0; transform:translateY(20px); }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes scanLine { to { left: 100%; } }
      `}</style>
    </section>
  )
}
