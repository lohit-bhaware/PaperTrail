'use client'

import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { Header } from './header'
import { Sidebar } from './sidebar'
import { FloatingChat } from '@/components/chat/floating-chat'

interface AppLayoutProps {
  children: React.ReactNode
  showNavigation?: boolean
}

export function AppLayout({ children, showNavigation = true }: AppLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const pathname = usePathname()

  // Temporarily disable FloatingChat on documents page to test interference
  const shouldShowFloatingChat = showNavigation && !pathname.startsWith('/documents')

  if (!showNavigation) {
    return (
      <div className="min-h-screen bg-background">
        <main className="flex-1">
          <div className="container py-6">
            {children}
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Main app container */}
      <div className="flex flex-1 min-h-0">
        {/* Sidebar */}
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          showNavigation={showNavigation}
        />

        {/* Main content */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Header */}
          <Header
            onMobileMenuToggle={() => setSidebarOpen(!sidebarOpen)}
            showNavigation={showNavigation}
            donationBannerVisible={false}
          />

          {/* Page content */}
          <main className="flex-1 overflow-y-auto">
            <div className="container py-6">
              {children}
            </div>
          </main>
        </div>
      </div>

      {/* Floating Chat - Temporarily disabled on documents page to test interference */}
      {shouldShowFloatingChat && <FloatingChat />}
    </div>
  )
}