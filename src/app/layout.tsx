import type { Metadata } from 'next'
import { Space_Grotesk } from 'next/font/google'
import { ClerkProvider } from '@clerk/nextjs'
import { ThemeProvider } from '@/components/providers/theme-provider'
import { QueryProvider } from '@/components/providers/query-provider'
import { LoadingProvider } from '@/components/providers/loading-provider'
import { NotificationProvider } from '@/contexts/notification-context'
import { BadgeNotificationProvider } from '@/contexts/badge-notification-context'
import { GlobalErrorProvider } from '@/contexts/global-error-context'
import { Analytics } from '@vercel/analytics/next'
import { ChunkErrorHandler } from '@/components/error-boundary/chunk-error-handler'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
})

export const metadata: Metadata = {
  title: 'PaperTrail - AI-Powered Document Management',
  description: 'Intelligent document management and chat system powered by AI.'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <body className={`${spaceGrotesk.className} ${spaceGrotesk.variable} antialiased`} suppressHydrationWarning={true}>
          <ChunkErrorHandler />
          <QueryProvider>
            <ThemeProvider
              attribute="class"
              defaultTheme="system"
              enableSystem
              themes={['light', 'dark', 'system']}
              disableTransitionOnChange
            >
              <LoadingProvider>
                <NotificationProvider>
                  <GlobalErrorProvider>
                    <BadgeNotificationProvider>
                      <div className="min-h-screen bg-background">
                        {children}
                      </div>
                    </BadgeNotificationProvider>
                  </GlobalErrorProvider>
                </NotificationProvider>
              </LoadingProvider>
            </ThemeProvider>
          </QueryProvider>
          <Analytics />
        </body>
      </html>
    </ClerkProvider>
  )
}