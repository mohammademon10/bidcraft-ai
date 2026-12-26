import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  ShieldCheck,
  Menu,
  X,
  Sun,
  Moon,
  RotateCcw,
  Globe,
  Cpu,
} from 'lucide-react'
import { useApp } from '@/context/AppContext'
import { t } from '@/data/i18n'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

export function Layout({ children }: { children: React.ReactNode }) {
  const { state, toggleDarkMode, setLanguage, resetDemoData } = useApp()
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const copy = t(state.language)

  const navItems = [
    { path: '/', label: copy.nav.home },
    { path: '/app', label: copy.nav.app },
    { path: '/features', label: copy.nav.features },
    { path: '/demo-user', label: copy.nav.demoUser },
    { path: '/demo-admin', label: copy.nav.demoAdmin },
    { path: '/admin', label: copy.nav.admin },
    { path: '/data', label: copy.nav.data },
    { path: '/security', label: copy.nav.security },
    { path: '/architecture', label: copy.nav.architecture },
    { path: '/presentation', label: copy.nav.presentation },
    { path: '/pitchdeck', label: copy.nav.pitchdeck },
    { path: '/audit', label: copy.nav.audit },
  ]

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/'
    return location.pathname === path || location.pathname.startsWith(`${path}/`)
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      {/* Slim Demo Simulation Mode bar */}
      <div className="bg-primary text-primary-foreground text-xs px-4 py-1.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Cpu className="h-3.5 w-3.5 shrink-0" />
          <span className="font-medium">{copy.demoModeBanner}</span>
          <span className="hidden sm:inline opacity-75">•</span>
          <span className="hidden sm:inline opacity-90">{state.tenant.name}</span>
          <Badge variant="outline" className="border-white/30 text-white text-[10px] py-0 px-1.5">
            {state.activeRole}
          </Badge>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setLanguage(state.language === 'en' ? 'bn' : 'en')}
            className="inline-flex items-center gap-1 hover:underline opacity-90 hover:opacity-100"
            title="Toggle English / বাংলা"
          >
            <Globe className="h-3 w-3" />
            {state.language === 'en' ? 'বাংলা' : 'EN'}
          </button>
          <span className="opacity-40">|</span>
          <button
            onClick={resetDemoData}
            className="inline-flex items-center gap-1 hover:underline opacity-90 hover:opacity-100"
          >
            <RotateCcw className="h-3 w-3" />
            {copy.resetDemo}
          </button>
        </div>
      </div>

      {/* Persistent Header with all 12 routes */}
      <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="max-w-[1440px] mx-auto px-4 h-14 flex items-center justify-between gap-3">
          <Link to="/" className="flex items-center gap-2 shrink-0 font-bold text-primary">
            <div className="h-8 w-8 rounded-md bg-primary text-primary-foreground flex items-center justify-center">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-bold tracking-tight text-foreground">{copy.brand}</div>
              <div className="text-[10px] text-muted-foreground font-normal hidden sm:block">
                Dhaka • RFP & Grant AI
              </div>
            </div>
          </Link>

          {/* Desktop nav - clean single row for all 12 routes */}
          <nav className="hidden xl:flex items-center gap-0.5 overflow-x-auto">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  'px-2.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors',
                  isActive(item.path)
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleDarkMode}
              aria-label="Toggle dark mode"
              className="h-8 w-8"
            >
              {state.darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
            <Button asChild size="sm" className="hidden sm:inline-flex h-8 text-xs">
              <Link to="/demo-user">Try Demo</Link>
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="xl:hidden h-8 w-8"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        {/* Tablet/Mobile Drawer */}
        {mobileOpen && (
          <div className="xl:hidden border-t bg-card px-4 py-3">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-1.5">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'px-3 py-2 rounded-md text-xs font-medium transition-colors',
                    isActive(item.path)
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 py-6 sm:px-6 lg:px-8">
        {children}
      </main>

      <footer className="border-t bg-muted/30 mt-10">
        <div className="max-w-[1440px] mx-auto px-4 py-6 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-muted-foreground">
          <div>
            <span className="font-semibold text-foreground">BidCraft AI</span> — AI Grant & RFP Response Automation Platform.
            All metrics marked <span className="font-medium text-foreground">Assumption</span> or <span className="font-medium text-foreground">Projection</span> are illustrative planning figures. Fixed demo FX: US$1 = ৳120 (Assumption).
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/features" className="hover:text-foreground">Features</Link>
            <Link to="/security" className="hover:text-foreground">Security</Link>
            <Link to="/data" className="hover:text-foreground">Data Governance</Link>
            <Link to="/audit" className="hover:text-foreground">Audit & Eval</Link>
            <Link to="/pitchdeck" className="hover:text-foreground">Pitch Deck</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
