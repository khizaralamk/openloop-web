import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import './components.css'
import './landing.css'
import './app.css'

const geist = localFont({ src: './fonts/geist-latin-wght-normal.woff2', variable: '--font-geist', weight: '100 900', display: 'swap' })
const geistMono = localFont({ src: './fonts/geist-mono-latin-wght-normal.woff2', variable: '--font-geist-mono', weight: '100 900', display: 'swap' })

export const metadata: Metadata = {
    title: 'openloops-appstore · App Store tools for Openloops agents',
    description: 'Worldwide ratings, reviews and competitors for any iOS app, as tools an Openloops agent can call.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
            <body>{children}</body>
        </html>
    )
}
