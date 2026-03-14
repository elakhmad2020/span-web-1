import Link from 'next/link'
import { NAV_LINKS, BRAND } from '@/lib/constants'

const FooterLogo = () => (
  <div className="flex items-center gap-2.5">
    <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-span-teal to-span-teal2 flex items-center justify-center flex-shrink-0">
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="8.5" y="2"  width="3" height="16" rx="1.5" fill="white"/>
        <rect x="2"   y="8.5" width="16" height="3" rx="1.5" fill="white"/>
      </svg>
    </div>
    <span className="font-spartan font-bold text-[1.1rem] text-white tracking-tight">
      Span <span className="text-span-muted">Healthcare</span>
    </span>
  </div>
)

export default function Footer() {
  return (
    <footer className="bg-span-navy text-white">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/8">

          {/* Brand */}
          <div className="lg:col-span-2">
            <FooterLogo />
            <p className="mt-4 text-[0.83rem] text-white/45 font-poppins leading-[1.75] max-w-xs">
              {BRAND.tagline}. Save, grow, and access quality care — all in one platform. Your health and your wealth, secured together.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-spartan font-bold text-[0.72rem] tracking-[0.1em] uppercase text-white mb-4">
              Navigate
            </h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map(link => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[0.83rem] text-white/45 font-poppins hover:text-span-muted transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-spartan font-bold text-[0.72rem] tracking-[0.1em] uppercase text-white mb-4">
              Contact
            </h4>
            <div className="space-y-3">
              {[
                { icon: 'pin',   text: BRAND.address },
                { icon: 'phone', text: `${BRAND.phone1} · ${BRAND.phone2}` },
                { icon: 'mail',  text: BRAND.email },
                { icon: 'clock', text: BRAND.hours },
              ].map(({ icon, text }) => (
                <div key={text} className="flex gap-2.5 items-start text-[0.8rem] text-white/45 font-poppins leading-[1.5]">
                  <ContactIcon type={icon} />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[0.75rem] text-white/35 font-poppins">
            © {new Date().getFullYear()} Span Healthcare. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-[0.7rem] text-span-muted/70 font-poppins">
            <svg width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 2L3 5v5c0 4.5 3 8 7 9 4-1 7-4.5 7-9V5l-7-3z"/>
            </svg>
            Shariah-Compliant · SEC-Regulated Investment Partner
          </div>
        </div>
      </div>
    </footer>
  )
}

function ContactIcon({ type }: { type: string }) {
  const cls = "flex-shrink-0 mt-0.5 text-span-muted"
  if (type === 'pin')   return <svg className={cls} width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 1a4 4 0 00-4 4c0 3 4 8 4 8s4-5 4-8a4 4 0 00-4-4z"/><circle cx="7" cy="5" r="1.5"/></svg>
  if (type === 'phone') return <svg className={cls} width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 2h3l1 2.5-1.5 1.5S5.5 8 6 8.5 8.5 10 8.5 10L10 8.5 12.5 9.5V12.5h-2C3.5 12.5 1.5 3.5 2 2z"/></svg>
  if (type === 'mail')  return <svg className={cls} width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="12" height="9" rx="1"/><polyline points="1,3 7,8 13,3"/></svg>
  return <svg className={cls} width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="7" cy="7" r="6"/><polyline points="7,4 7,7 9,8.5"/></svg>
}
