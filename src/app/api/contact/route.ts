import { NextRequest, NextResponse } from 'next/server'

export const runtime = 'nodejs'

interface ContactPayload {
  name: string
  email: string
  company?: string
  projectType?: string
  budget?: string
  message?: string
  locale?: string
}

function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export async function POST(req: NextRequest) {
  try {
    const body: ContactPayload = await req.json()
    const { name, email, company, projectType, budget, message, locale } = body

    // ── Validation ──────────────────────────────────────────
    if (!name?.trim() || !email?.trim()) {
      return NextResponse.json(
        { error: 'Name and email are required.' },
        { status: 400 }
      )
    }
    if (!validateEmail(email)) {
      return NextResponse.json(
        { error: 'Invalid email address.' },
        { status: 400 }
      )
    }

    // ── Build email content ──────────────────────────────────
    const isPt  = locale === 'pt'
    const toEmail = process.env.CONTACT_EMAIL ?? 'ola@vortex.dev'

    const subject = isPt
      ? `Novo contato de ${name} — Vortex`
      : `New contact from ${name} — Vortex`

    const htmlBody = `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#0A0A0F;color:#ffffff;padding:32px;border-radius:12px;">
        <div style="font-size:1.8rem;font-weight:800;letter-spacing:-0.04em;margin-bottom:8px;">
          Vortex<span style="color:#00FFB2">.</span>
        </div>
        <p style="color:#8B8B9E;font-size:0.8rem;margin-bottom:28px;border-bottom:1px solid rgba(255,255,255,0.08);padding-bottom:16px;">
          ${isPt ? 'Novo contato via formulário do site' : 'New contact via website form'}
        </p>

        <table style="width:100%;border-collapse:collapse;">
          ${row(isPt ? 'Nome' : 'Name', name)}
          ${row('Email', `<a href="mailto:${email}" style="color:#6C47FF">${email}</a>`)}
          ${company ? row(isPt ? 'Empresa' : 'Company', company) : ''}
          ${projectType ? row(isPt ? 'Tipo de projeto' : 'Project type', projectType) : ''}
          ${budget ? row(isPt ? 'Orçamento' : 'Budget', budget) : ''}
          ${message ? row(isPt ? 'Mensagem' : 'Message', message.replace(/\n/g, '<br>')) : ''}
        </table>

        <div style="margin-top:28px;padding:16px;background:#111118;border-radius:8px;border-left:3px solid #6C47FF;">
          <p style="margin:0;font-size:0.78rem;color:#8B8B9E;">
            ${isPt
              ? `Responda diretamente para <a href="mailto:${email}" style="color:#6C47FF">${email}</a>`
              : `Reply directly to <a href="mailto:${email}" style="color:#6C47FF">${email}</a>`
            }
          </p>
        </div>

        <p style="margin-top:24px;font-size:0.7rem;color:#8B8B9E;text-align:center;">
          vortex.dev &nbsp;·&nbsp; ${new Date().toLocaleString(isPt ? 'pt-BR' : 'en-US')}
        </p>
      </div>
    `

    const textBody = [
      subject,
      '---',
      `Name: ${name}`,
      `Email: ${email}`,
      company    ? `Company: ${company}` : '',
      projectType ? `Project: ${projectType}` : '',
      budget     ? `Budget: ${budget}` : '',
      message    ? `Message: ${message}` : '',
    ].filter(Boolean).join('\n')

    // ── Send with Resend ─────────────────────────────────────
    const RESEND_KEY = process.env.RESEND_API_KEY

    if (!RESEND_KEY) {
      // Dev mode — log and return success so you can test locally without a key
      console.log('[contact] No RESEND_API_KEY — would have sent:')
      console.log(textBody)
      return NextResponse.json({ ok: true, dev: true })
    }

    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${RESEND_KEY}`,
      },
      body: JSON.stringify({
        from: 'Vortex Site <noreply@vortex.dev>',
        to:   [toEmail],
        reply_to: email,
        subject,
        html: htmlBody,
        text: textBody,
      }),
    })

    if (!resendRes.ok) {
      const err = await resendRes.text()
      console.error('[contact] Resend error:', err)
      return NextResponse.json(
        { error: 'Failed to send message. Please try again.' },
        { status: 500 }
      )
    }

    // ── Auto-reply to lead ───────────────────────────────────
    const autoReplySubject = isPt
      ? `Recebemos sua mensagem, ${name.split(' ')[0]}! — Vortex`
      : `Got your message, ${name.split(' ')[0]}! — Vortex`

    const autoReplyHtml = `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#0A0A0F;color:#ffffff;padding:32px;border-radius:12px;">
        <div style="font-size:1.8rem;font-weight:800;letter-spacing:-0.04em;margin-bottom:24px;">
          Vortex<span style="color:#00FFB2">.</span>
        </div>
        <h2 style="font-size:1.3rem;font-weight:700;margin-bottom:12px;">
          ${isPt ? `Olá, ${name.split(' ')[0]}!` : `Hi ${name.split(' ')[0]}!`}
        </h2>
        <p style="color:#8B8B9E;line-height:1.7;margin-bottom:16px;">
          ${isPt
            ? 'Recebemos sua mensagem e já está com nossa equipe. Respondemos em até 24 horas úteis.'
            : 'We received your message and it\'s already with our team. We respond within 24 business hours.'
          }
        </p>
        <p style="color:#8B8B9E;line-height:1.7;margin-bottom:28px;">
          ${isPt
            ? 'Enquanto isso, siga a Vortex no LinkedIn para ver nossos projetos mais recentes.'
            : 'In the meantime, follow Vortex on LinkedIn to see our latest projects.'
          }
        </p>
        <a href="https://vortex.dev"
           style="display:inline-block;padding:12px 24px;background:#6C47FF;border-radius:8px;color:#fff;font-weight:700;text-decoration:none;font-size:0.9rem;">
          ${isPt ? 'Ver nosso portfólio' : 'View our portfolio'} →
        </a>
        <p style="margin-top:32px;font-size:0.7rem;color:#8B8B9E;border-top:1px solid rgba(255,255,255,0.08);padding-top:16px;">
          Vortex Digital &nbsp;·&nbsp; vortex.dev
        </p>
      </div>
    `

    // Fire and forget — don't block on auto-reply
    fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${RESEND_KEY}`,
      },
      body: JSON.stringify({
        from: 'Vortex <ola@vortex.dev>',
        to:   [email],
        subject: autoReplySubject,
        html: autoReplyHtml,
      }),
    }).catch(console.error)

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('[contact] Unexpected error:', err)
    return NextResponse.json(
      { error: 'Unexpected error. Please try again.' },
      { status: 500 }
    )
  }
}

function row(label: string, value: string) {
  return `
    <tr>
      <td style="padding:8px 0;color:#8B8B9E;font-size:0.78rem;width:120px;vertical-align:top;">${label}</td>
      <td style="padding:8px 0;color:#ffffff;font-size:0.82rem;">${value}</td>
    </tr>
  `
}
