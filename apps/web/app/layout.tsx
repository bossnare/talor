import type { Metadata, Viewport } from 'next'
import { GeistMono } from 'geist/font/mono'
import { GeistSans } from 'geist/font/sans'
import { Suspense, type ReactNode } from 'react'
import { Providers } from '@/components/providers'
import { LoginDialog } from '@/features/auth/login-dialog'
import '@/styles/globals.css'

export const metadata: Metadata = {
  title: { default: 'Talor — Write the day down. Keep the story.', template: '%s · Talor' },
  description:
    'Talor is a collaborative note-taking and writing app for small teams, students and writers.',
}

export const viewport: Viewport = { viewportFit: 'cover' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <Providers>
          {children}
          {/* useSearchParams() needs a Suspense boundary */}
          <Suspense>
            <LoginDialog />
          </Suspense>
        </Providers>
      </body>
    </html>
  )
}
