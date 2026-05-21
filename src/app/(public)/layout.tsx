'use client'

import { Sidebar, MobileTopBar, MobileBottomNav } from '@/components/shared/Navbar'

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <MobileTopBar />
      <div className="app-shell app-desktop">
        <Sidebar />
        <main className="main-content">
          <div className="content-inner">
            {children}
          </div>
        </main>
      </div>
      <MobileBottomNav />
    </>
  )
}
