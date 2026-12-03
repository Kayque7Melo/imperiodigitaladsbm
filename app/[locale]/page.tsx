import { notFound } from 'next/navigation'
import { headers } from 'next/headers'
import Home from '@/components/Home'
import { isLocale } from '@/lib/business'
import { pageMetadata, organizationJsonLd, websiteJsonLd } from '@/lib/seo'

type Props = { params: Promise<{locale: string}> }

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  return isLocale(locale) ? pageMetadata(locale) : {}
}

export default async function LocalizedHome({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const nonce = (await headers()).get('x-nonce') ?? undefined
  return <>
    <Home lang={locale} />
    <script nonce={nonce} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()).replace(/</g, '\\u003c') }} />
    <script nonce={nonce} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd()).replace(/</g, '\\u003c') }} />
  </>
}

