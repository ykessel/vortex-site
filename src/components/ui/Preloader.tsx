'use client'

import { useEffect, useState } from 'react'
import { useTranslations } from 'next-intl'

export function Preloader() {
  const t = useTranslations('preloader')
  const [done, setDone] = useState(false)
  const [mounted, setMounted] = useState(false)
  const letters = t.raw('letters') as string[]

  useEffect(() => {
    setMounted(true)
    const timer = setTimeout(() => setDone(true), 2000)
    return () => clearTimeout(timer)
  }, [])

  if (!mounted) return null

  return (
    <div
      className={`fixed inset-0 z-[9000] flex items-center justify-center bg-void transition-all duration-700 ${
        done ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="text-center">
        {/* Wordmark */}
        <div className="overflow-hidden">
          <div className="flex items-baseline justify-center" style={{ fontSize: 'clamp(2.5rem, 8vw, 5rem)', fontWeight: 800, letterSpacing: '-0.06em' }}>
            {letters.map((letter, i) => (
              <span
                key={i}
                className={letter === '.' ? 'text-neon' : 'text-white'}
                style={{
                  display: 'inline-block',
                  animation: `slideUp 0.5s cubic-bezier(0.76,0,0.24,1) ${0.1 + i * 0.06}s both`,
                }}
              >
                {letter}
              </span>
            ))}
          </div>
        </div>

        {/* Progress bar */}
        <div className="mx-auto mt-6 h-[2px] w-48 overflow-hidden rounded-full bg-elevated">
          <div
            className="h-full rounded-full"
            style={{
              background: 'linear-gradient(90deg, #6C47FF, #00FFB2)',
              animation: 'loadBar 1.4s ease forwards 0.5s',
              width: 0,
            }}
          />
        </div>
      </div>

      <style jsx global>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(40px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes loadBar {
          to { width: 100%; }
        }
      `}</style>
    </div>
  )
}
