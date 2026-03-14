'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS } from '@/lib/constants'
import { cn } from '@/lib/utils'

export default function Navbar() {
  const [scrolled,    setScrolled]    = useState(false)
  const [mobileOpen,  setMobileOpen]  = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menu on route change
  useEffect(() => { setMobileOpen(false) }, [pathname])

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          'bg-white/95 backdrop-blur-md border-b border-span-teal/15',
          scrolled ? 'h-[58px] shadow-sm shadow-span-teal/8' : 'h-[70px]'
        )}
      >
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 text-decoration-none">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-span-teal to-span-teal2 flex items-center justify-center flex-shrink-0 relative overflow-hidden">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <rect x="8.5" y="2"  width="3" height="16" rx="1.5" fill="white"/>
                <rect x="2"   y="8.5" width="16" height="3" rx="1.5" fill="white"/>
              </svg>
              <div className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-white/20" />
            </div>
            <span className="font-spartan font-bold text-[1.15rem] text-span-navy tracking-tight">
              Span <span className="text-span-teal">Healthcare</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'font-poppins text-[0.78rem] font-medium tracking-[0.07em] uppercase transition-colors duration-200 relative',
                  pathname === link.href
                    ? 'text-span-teal'
                    : 'text-span-navy/60 hover:text-span-teal',
                  'after:absolute after:bottom-[-3px] after:left-0 after:h-px after:bg-span-teal after:transition-all after:duration-300',
                  pathname === link.href ? 'after:w-full' : 'after:w-0 hover:after:w-full'
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/contact" className="btn-primary text-[0.78rem] py-2.5 px-5">
              Get Started Free
            </Link>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 text-span-navy/70 hover:text-span-teal transition-colors"
            onClick={() => setMobileOpen(v => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={cn(
          'fixed inset-0 z-40 md:hidden transition-all duration-300',
          mobileOpen ? 'pointer-events-auto' : 'pointer-events-none'
        )}
      >
        {/* Backdrop */}
        <div
          className={cn(
            'absolute inset-0 bg-span-navy/30 backdrop-blur-sm transition-opacity duration-300',
            mobileOpen ? 'opacity-100' : 'opacity-0'
          )}
          onClick={() => setMobileOpen(false)}
        />

        {/* Panel */}
        <div
          className={cn(
            'absolute top-0 right-0 h-full w-[75%] max-w-sm bg-white shadow-2xl transition-transform duration-300',
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          )}
        >
          <div className="flex items-center justify-between p-6 border-b border-span-teal/12">
            <span className="font-spartan font-bold text-span-navy">Menu</span>
            <button onClick={() => setMobileOpen(false)} className="text-span-navy/60 hover:text-span-teal">
              <X size={20} />
            </button>
          </div>

          <nav className="p-6 flex flex-col gap-1">
            {NAV_LINKS.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'font-poppins text-[0.85rem] font-medium py-3.5 px-4 rounded-lg transition-all duration-200',
                  pathname === link.href
                    ? 'text-span-teal bg-span-teal/8'
                    : 'text-span-navy/70 hover:text-span-teal hover:bg-span-light'
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-4 pt-4 border-t border-span-teal/10">
              <Link href="/contact" className="btn-primary w-full justify-center text-sm">
                Get Started Free
              </Link>
            </div>
          </nav>

          {/* Contact quick links */}
          <div className="absolute bottom-8 left-6 right-6 text-[0.72rem] text-span-navy/40 font-poppins">
            <p>08036102499 · 09039222028</p>
            <p className="mt-1">info@spanhealthcare.com.ng</p>
          </div>
        </div>
      </div>

      {/* Spacer */}
      <div className="h-[70px]" />
    </>
  )
}
