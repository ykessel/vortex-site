'use client'

import { useState, useRef } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { SectionReveal } from '@/components/ui/SectionReveal'

type Status = 'idle' | 'loading' | 'success' | 'error'

export function Contact() {
  const t      = useTranslations('contact')
  const tf     = useTranslations('contact.form')
  const tc     = useTranslations('contact.channels')
  const locale = useLocale()

  const [status, setStatus]   = useState<Status>('idle')
  const [errMsg, setErrMsg]   = useState('')
  const formRef               = useRef<HTMLFormElement>(null)

  const projectTypes = tf.raw('projectTypes') as string[]
  const budgets      = tf.raw('budgets') as string[]

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('loading')
    setErrMsg('')

    const fd   = new FormData(e.currentTarget)
    const data = {
      name:        fd.get('name') as string,
      email:       fd.get('email') as string,
      company:     fd.get('company') as string,
      projectType: fd.get('projectType') as string,
      budget:      fd.get('budget') as string,
      message:     fd.get('message') as string,
      locale,
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      const json = await res.json()

      if (!res.ok) {
        setErrMsg(json.error ?? 'Something went wrong.')
        setStatus('error')
        return
      }

      setStatus('success')
      formRef.current?.reset()
    } catch {
      setErrMsg(locale === 'pt' ? 'Erro de conexão. Tente novamente.' : 'Connection error. Please try again.')
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="px-[5vw] py-24 bg-void">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">

        {/* ── Left — info ── */}
        <div>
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

          <SectionReveal delay={140}>
            <p className="text-[1.05rem] text-muted leading-relaxed mb-10">{t('sub')}</p>
          </SectionReveal>

          {/* Channels */}
          <SectionReveal delay={200}>
            <div className="flex flex-col gap-3.5">
              <a
                href="https://wa.me/5511999999999"
                target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-surface rounded-xl border border-white/[0.06] hover:border-violet transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-[9px] bg-[rgba(37,211,102,0.12)] flex items-center justify-center text-[1.1rem] flex-shrink-0">💬</div>
                <div>
                  <div className="text-[0.68rem] text-muted font-medium mb-0.5">{tc('whatsapp.label')}</div>
                  <div className="text-[0.88rem] font-semibold">{tc('whatsapp.value')}</div>
                </div>
              </a>

              <a
                href="https://calendly.com/vortex"
                target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-surface rounded-xl border border-white/[0.06] hover:border-violet transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-[9px] bg-violet/[0.12] flex items-center justify-center text-[1.1rem] flex-shrink-0">📅</div>
                <div>
                  <div className="text-[0.68rem] text-muted font-medium mb-0.5">{tc('calendly.label')}</div>
                  <div className="text-[0.88rem] font-semibold">{tc('calendly.value')}</div>
                </div>
              </a>

              <a
                href="mailto:ola@vortex.dev"
                className="flex items-center gap-4 p-4 bg-surface rounded-xl border border-white/[0.06] hover:border-violet transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-[9px] bg-white/[0.06] flex items-center justify-center text-[1.1rem] flex-shrink-0">✉️</div>
                <div>
                  <div className="text-[0.68rem] text-muted font-medium mb-0.5">{tc('email.label')}</div>
                  <div className="text-[0.88rem] font-semibold">{tc('email.value')}</div>
                </div>
              </a>
            </div>
          </SectionReveal>

          <SectionReveal delay={280}>
            <div className="mt-6 inline-flex items-center gap-2 text-[0.72rem] font-mono text-neon">
              <span className="w-1.5 h-1.5 rounded-full bg-neon animate-pulse-dot" />
              {t('badge')}
            </div>
          </SectionReveal>
        </div>

        {/* ── Right — form ── */}
        <SectionReveal delay={200}>
          {status === 'success' ? (
            /* Success state */
            <div className="flex flex-col items-center justify-center text-center h-full min-h-[480px] gap-6 p-8 bg-surface rounded-2xl border border-neon/20">
              <div className="w-16 h-16 rounded-full bg-neon/10 border border-neon/30 flex items-center justify-center text-3xl">✓</div>
              <div>
                <h3 className="text-[1.3rem] font-bold mb-2">
                  {locale === 'pt' ? 'Mensagem enviada!' : 'Message sent!'}
                </h3>
                <p className="text-[0.88rem] text-muted leading-relaxed max-w-xs">
                  {locale === 'pt'
                    ? 'Recebemos seu contato e respondemos em até 24 horas úteis. Verifique também sua caixa de entrada.'
                    : 'We received your message and will reply within 24 business hours. Check your inbox for a confirmation.'
                  }
                </p>
              </div>
              <button
                onClick={() => setStatus('idle')}
                className="text-[0.8rem] text-muted hover:text-white transition-colors underline underline-offset-2"
              >
                {locale === 'pt' ? 'Enviar outra mensagem' : 'Send another message'}
              </button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>

              {/* Name + Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[0.72rem] font-medium text-muted mb-1.5">{tf('name')} *</label>
                  <input
                    name="name" type="text" required
                    placeholder={tf('namePlaceholder')}
                    className="w-full px-4 py-3 rounded-[10px] text-[0.88rem] form-input-dark"
                  />
                </div>
                <div>
                  <label className="block text-[0.72rem] font-medium text-muted mb-1.5">{tf('email')} *</label>
                  <input
                    name="email" type="email" required
                    placeholder={tf('emailPlaceholder')}
                    className="w-full px-4 py-3 rounded-[10px] text-[0.88rem] form-input-dark"
                  />
                </div>
              </div>

              {/* Company */}
              <div>
                <label className="block text-[0.72rem] font-medium text-muted mb-1.5">{tf('company')}</label>
                <input
                  name="company" type="text"
                  placeholder={tf('companyPlaceholder')}
                  className="w-full px-4 py-3 rounded-[10px] text-[0.88rem] form-input-dark"
                />
              </div>

              {/* Project type + Budget */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[0.72rem] font-medium text-muted mb-1.5">{tf('projectType')}</label>
                  <select name="projectType" className="w-full px-4 py-3 rounded-[10px] text-[0.88rem] form-input-dark">
                    <option value="">{tf('select')}</option>
                    {projectTypes.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[0.72rem] font-medium text-muted mb-1.5">{tf('budget')}</label>
                  <select name="budget" className="w-full px-4 py-3 rounded-[10px] text-[0.88rem] form-input-dark">
                    <option value="">{tf('select')}</option>
                    {budgets.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-[0.72rem] font-medium text-muted mb-1.5">{tf('message')}</label>
                <textarea
                  name="message" rows={4}
                  placeholder={tf('messagePlaceholder')}
                  className="w-full px-4 py-3 rounded-[10px] text-[0.88rem] form-input-dark resize-none"
                />
              </div>

              {/* Error message */}
              {status === 'error' && (
                <div className="flex items-center gap-2 px-4 py-3 bg-red-500/10 border border-red-500/30 rounded-[10px] text-[0.8rem] text-red-400">
                  <span>⚠</span> {errMsg}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={status === 'loading'}
                className={`w-full py-3.5 rounded-[10px] text-[0.92rem] font-bold flex items-center justify-center gap-2.5 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed ${
                  status === 'loading'
                    ? 'bg-violet/70 text-white'
                    : 'bg-violet text-white hover:opacity-85 hover:-translate-y-0.5'
                }`}
              >
                {status === 'loading' ? (
                  <>
                    <Spinner />
                    {locale === 'pt' ? 'Enviando...' : 'Sending...'}
                  </>
                ) : tf('submit')}
              </button>

              <p className="text-[0.65rem] text-muted leading-relaxed">{tf('privacy')}</p>
            </form>
          )}
        </SectionReveal>
      </div>
    </section>
  )
}

function Spinner() {
  return (
    <svg className="animate-spin" width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" />
      <path d="M14 8a6 6 0 0 0-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
