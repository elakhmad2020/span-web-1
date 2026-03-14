import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = { title: 'Partners' }

const partners = [
  {
    name: 'Shimal Environmental Services',
    category: 'Strategic Partner',
    desc: 'A leading environmental services company in Northern Nigeria providing fumigation, waste management, and facility maintenance. Shimal channels employee health benefits through Span, ensuring their workforce has consistent, quality healthcare access.',
    icon: 'shimal',
  },
  {
    name: 'AmashaPay',
    category: 'Fintech Partner',
    desc: 'A forward-thinking fintech platform enabling seamless payment processing, virtual accounts, and digital transactions. AmashaPay powers the payment rails that make depositing into your Span wallet fast, secure, and friction-free.',
    icon: 'amasha',
  },
  {
    name: 'Boldage Consulting Group',
    category: 'Advisory Partner',
    desc: 'A professional consulting firm providing strategic advisory, business development, and organisational growth services. Boldage helps Span refine its go-to-market strategy and expand into new markets across Northern Nigeria.',
    icon: 'boldage',
  },
  {
    name: 'Konooz Investment Ltd.',
    category: 'Investment Partner',
    desc: 'A SEC-registered, Shariah-compliant fund management company. Konooz manages the investment of Span member deposits through ethical, riba-free instruments — ensuring every naira saved grows responsibly and transparently.',
    icon: 'konooz',
  },
]

function PartnerIcon({ type }: { type: string }) {
  const base = { width: 40, height: 40, viewBox: '0 0 40 40', fill: 'none' as const }
  if (type === 'shimal') return (
    <svg {...base}>
      <circle cx="20" cy="20" r="16" stroke="#3d9cb0" strokeWidth="1.6"/>
      <path d="M20 4 Q32 10 32 20 Q32 30 20 36 Q26 26 24 20 Q22 14 20 4Z" fill="#3d9cb0" opacity=".7"/>
      <circle cx="17" cy="20" r="8" stroke="#3d9cb0" strokeWidth="1.4"/>
    </svg>
  )
  if (type === 'amasha') return (
    <svg {...base}>
      <rect x="4" y="10" width="26" height="20" rx="4" stroke="#3d9cb0" strokeWidth="1.6"/>
      <path d="M12 10V8a8 8 0 0116 0v2" stroke="#3d9cb0" strokeWidth="1.4" strokeLinecap="round"/>
      <path d="M24 18 L30 22 L24 26" stroke="#3d9cb0" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      <text x="10" y="25" fontFamily="League Spartan" fontSize="11" fontWeight="700" fill="#3d9cb0">A</text>
    </svg>
  )
  if (type === 'boldage') return (
    <svg {...base}>
      <polygon points="20,4 32,4 38,14 32,24 20,24 14,14" stroke="#3d9cb0" strokeWidth="1.6" fill="rgba(61,156,176,.06)"/>
      <polygon points="20,8 30,8 34,14 30,20 20,20 16,14" fill="rgba(61,156,176,.08)"/>
      <line x1="20" y1="10" x2="20" y2="18" stroke="#3d9cb0" strokeWidth="1.8" strokeLinecap="round"/>
      <circle cx="20" cy="9" r="1.8" fill="#3d9cb0"/>
    </svg>
  )
  // konooz
  return (
    <svg {...base}>
      <path d="M24 4 Q36 10 36 20 Q36 30 24 36 Q30 26 28 20 Q26 14 24 4Z" stroke="#3d9cb0" strokeWidth="1.6" strokeLinecap="round" fill="none"/>
      <circle cx="16" cy="20" r="10" stroke="#3d9cb0" strokeWidth="1.5"/>
      <path d="M12 14 L12 26 M12 20 L19 14 M12 20 L19 26" stroke="#3d9cb0" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )
}

// Marquee items — duplicated for seamless loop
const marqueeItems = [...partners, ...partners]

export default function PartnersPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-span-light py-24 px-6 border-b border-span-teal/12">
        <div className="max-w-4xl mx-auto text-center">
          <div className="sec-label justify-center">Our Ecosystem</div>
          <h1 className="sec-title mx-auto mb-4">
            Built on trusted <em>partnerships</em>
          </h1>
          <p className="sec-sub mx-auto max-w-xl">
            Span Healthcare does not operate alone. We are backed by a network of strategic, fintech, advisory, and investment partners — each contributing to a platform that genuinely works for Nigerians.
          </p>
        </div>
      </section>

      {/* Marquee strip */}
      <div className="bg-white border-b border-span-teal/10 py-8 overflow-hidden relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
        <div
          className="flex gap-0 w-max"
          style={{ animation: 'marquee 28s linear infinite' }}
        >
          {marqueeItems.map((p, i) => (
            <div
              key={i}
              className="flex items-center gap-3 px-10 border-r border-span-teal/12 flex-shrink-0 opacity-55 hover:opacity-100 transition-opacity"
            >
              <PartnerIcon type={p.icon} />
              <div>
                <div className="font-spartan font-bold text-[0.88rem] text-span-navy whitespace-nowrap">{p.name}</div>
                <div className="font-poppins text-[0.65rem] text-span-navy/45 uppercase tracking-wide">{p.category}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Partner detail cards */}
      <section className="bg-white py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="sec-label">Partner Profiles</div>
          <h2 className="sec-title mb-10">The organisations behind <em>Span</em></h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {partners.map((p, i) => (
              <div key={i} className="card group relative overflow-hidden">
                <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-span-teal to-span-teal2 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex items-start gap-5 mb-4">
                  <div className="w-14 h-14 rounded-xl bg-span-teal/6 border border-span-teal/15 flex items-center justify-center flex-shrink-0">
                    <PartnerIcon type={p.icon} />
                  </div>
                  <div>
                    <div className="tag mb-1">{p.category}</div>
                    <h3 className="font-spartan font-bold text-[1.15rem] text-span-navy leading-tight">{p.name}</h3>
                  </div>
                </div>
                <p className="font-poppins text-[0.83rem] text-span-navy/55 leading-[1.72]">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Become a partner */}
      <section className="bg-span-light py-24 px-6 border-t border-span-teal/12">
        <div className="max-w-4xl mx-auto text-center">
          <div className="sec-label justify-center">Partnership Opportunities</div>
          <h2 className="sec-title mx-auto mb-4">Want to partner with Span?</h2>
          <p className="sec-sub mx-auto max-w-xl mb-8">
            We are actively seeking hospital networks, pharmacies, diagnostic centres, employers, and fintech providers who share our commitment to making quality healthcare accessible to every Nigerian.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10 text-left">
            {[
              { title: 'Healthcare Providers', desc: 'Join our provider network and reach thousands of Span members who pay directly from their health wallets — no claims, no delays.' },
              { title: 'Employers', desc: 'Offer your team a meaningful health benefit. Span corporate plans are customisable, affordable, and loved by employees.' },
              { title: 'Technology Partners', desc: 'Integrate with Span to offer your users health savings capabilities, payment rails, or Shariah-compliant investment products.' },
            ].map(c => (
              <div key={c.title} className="card">
                <h4 className="font-spartan font-bold text-[1rem] text-span-navy mb-2">{c.title}</h4>
                <p className="font-poppins text-[0.78rem] text-span-navy/50 leading-[1.65]">{c.desc}</p>
              </div>
            ))}
          </div>

          <Link href="/contact" className="btn-primary">
            Become a Partner <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </>
  )
}
