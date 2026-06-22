import type { Metadata } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { routing } from '@/i18n/routing'
import '../globals.css'

type Props = {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'hero' })

  const isPt = locale === 'pt'

  return {
    title: {
      default: 'Vortex — Agência de Desenvolvimento Web e Mobile',
      template: '%s | Vortex',
    },
    description: isPt
      ? 'Agência digital brasileira especializada em desenvolvimento de aplicativos web e mobile para startups, e-commerce e empresas. Do MVP ao enterprise.'
      : 'Brazilian digital agency specialising in web and mobile app development for startups, e-commerce and enterprise. From MVP to global scale.',
    keywords: isPt
      ? ['agência de desenvolvimento web', 'desenvolvimento de aplicativos', 'agência digital brasil', 'criar aplicativo mobile', 'desenvolvimento web']
      : ['web development agency Brazil', 'mobile app development Brazil', 'software development Brazil', 'Brazilian digital agency'],
    openGraph: {
      title: isPt ? 'Vortex — Construímos o digital que move negócios' : "Vortex — We build what's next",
      description: isPt
        ? 'Agência digital brasileira. Desenvolvimento web, mobile, UI/UX e MVPs. Do projeto ao launch.'
        : 'Brazilian digital agency. Web development, mobile apps, UI/UX and MVPs. From project to launch.',
      url: isPt ? 'https://vortex.dev' : 'https://vortex.dev/en',
      siteName: 'Vortex',
      locale: isPt ? 'pt_BR' : 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: isPt ? 'Vortex — Agência Digital' : 'Vortex — Digital Agency',
    },
    robots: { index: true, follow: true },
    alternates: {
      canonical: isPt ? 'https://vortex.dev' : 'https://vortex.dev/en',
      languages: {
        'pt-BR': 'https://vortex.dev',
        'en': 'https://vortex.dev/en',
      },
    },
  }
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params

  if (!routing.locales.includes(locale as 'pt' | 'en')) {
    notFound()
  }

  const messages = await getMessages()

  return (
    <html lang={locale === 'pt' ? 'pt-BR' : 'en'} className="noise">
      <body>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
