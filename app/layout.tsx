import type { ReactNode } from 'react'
import { headers } from 'next/headers'
import localFont from 'next/font/local'
import { isLocale, tags } from '@/lib/business'
import './globals.css'

const geist = localFont({
  src: '../node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2',
  weight: '100 900', variable: '--font-geist', display: 'swap',
})
const instrument = localFont({
  src: '../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2',
  weight: '400', style: 'italic', variable: '--font-editorial', display: 'swap',
})

export default async function RootLayout({ children }: { children: ReactNode }) {
  const code = (await headers()).get('x-imperio-locale') ?? 'pt'
  return <html lang={isLocale(code) ? tags[code] : 'pt-BR'} className={geist.variable + ' ' + instrument.variable}><body>{children}</body></html>
}

