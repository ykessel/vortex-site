'use client'

import { useEffect, useState } from 'react'
import { useTranslations } from 'next-intl'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'

export function Nav() {
  const t = useTranslations('nav')
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const pathname = usePathname()
  const isEN = pathname.startsWith('/en')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [
    { href: '#services',      label: t('services') },
    { href: '#portfolio',     label: t('portfolio') },
    { href: '#about',         label: t('about') },
    { href: '#process',       label: t('process') },
    { href: '#contact',       label: t('contact') },
  ]

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-[5vw] py-5 transition-all duration-300 ${
          scrolled ? 'bg-void/85 backdrop-blur-xl border-b border-white/[0.06]' : ''
        }`}
      >
        {/* Logo */}
        <a href="#" className="flex items-baseline text-[1.3rem] font-extrabold tracking-[-0.05em] text-white">
          Vortex<span className="text-neon">.</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[0.82rem] font-medium text-muted hover:text-white transition-colors duration-200"
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* Lang switch */}
          <div className="hidden md:flex items-center gap-1">
            <a
              href="/"
              className={`text-[0.65rem] font-bold font-mono px-2 py-1 rounded border transition-all ${
                !isEN ? 'border-violet text-violet' : 'border-white/10 text-muted hover:border-white/30'
              }`}
            >
              PT
            </a>
            <a
              href="/en"
              className={`text-[0.65rem] font-bold font-mono px-2 py-1 rounded border transition-all ${
                isEN ? 'border-violet text-violet' : 'border-white/10 text-muted hover:border-white/30'
              }`}
            >
              EN
            </a>
          </div>

          {/* CTA */}
          <a
            href="#contact"
            className="hidden md:inline-flex items-center px-5 py-2.5 bg-violet rounded-[8px] text-[0.82rem] font-semibold text-white hover:opacity-85 hover:-translate-y-px transition-all duration-200"
          >
            {t('cta')}
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-[5px] p-1"
            aria-label="Menu"
          >
            <span className={`block w-[22px] h-[1.5px] bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[6.5px]' : ''}`} />
            <span className={`block w-[22px] h-[1.5px] bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-[22px] h-[1.5px] bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[6.5px]' : ''}`} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-[99] bg-void/98 backdrop-blur-xl flex flex-col justify-center items-center gap-8 transition-all duration-500 md:hidden ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {navLinks.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={() => setMenuOpen(false)}
            className="text-3xl font-bold tracking-tight text-white hover:text-violet transition-colors"
          >
            {l.label}
          </a>
        ))}
        <a
          href="#contact"
          onClick={() => setMenuOpen(false)}
          className="mt-4 px-8 py-3 bg-violet rounded-[10px] text-base font-semibold text-white"
        >
          {t('cta')}
        </a>
        <div className="flex gap-2 mt-2">
          <a href="/" className={`text-xs font-mono font-bold px-3 py-1.5 rounded border ${!isEN ? 'border-violet text-violet' : 'border-white/10 text-muted'}`}>PT</a>
          <a href="/en" className={`text-xs font-mono font-bold px-3 py-1.5 rounded border ${isEN ? 'border-violet text-violet' : 'border-white/10 text-muted'}`}>EN</a>
        </div>
      </div>
    </>
  )
}
