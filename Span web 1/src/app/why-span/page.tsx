import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { HEALTH_STATS } from '@/lib/constants'

export const metadata: Metadata = { title: 'Why Span' }

export default function WhySpanPage() {
  return (
    <>
      <section className="bg-span-light py-24 px-6 border-b border-span-teal/12">
        <div className="max-w-4xl mx-auto text-center">
          <div className="sec-label justify-center">The Case for Health Savings</div>
          <h1 className="sec-title mx-auto mb-4">Your health costs will rise.<br /><em>Will your savings?</em></h1>
          <p className="sec-sub mx-auto max-w-xl">Nigeria is experiencing a quiet but serious chronic disease crisis. Understanding the numbers is the first step to protecting yourself and your family.</p>
        </div>
      </section>

      {/* Disease stats */}
      <section className="bg-white py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="sec-label">The Nigerian Health Reality</div>
          <h2 className="sec-title mb-10">Conditions that demand <em>preparation</em></h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {HEALTH_STATS.map((s, i) => (
              <div key={i} className="card group relative overflow-hidden">
                <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-span-teal to-span-teal2 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="font-spartan font-extrabold text-[2rem] text-span-teal leading-none mb-2">{s.stat}</div>
                <div className="font-spartan font-bold text-[1rem] text-span-navy mb-3">{s.title}</div>
                <p className="font-poppins text-[0.8rem] text-span-navy/50 leading-[1.68]">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why save */}
      <section className="bg-span-light py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="sec-label">The Savings Argument</div>
            <h2 className="sec-title mb-6">Why a dedicated health savings account <em>changes everything</em></h2>
            <div className="space-y-5">
              {[
                { title: 'Health costs compound — so should your savings', desc: 'Medication for a chronic condition does not get cheaper over time. The earlier you build your savings, the more comfortable your future healthcare is.' },
                { title: 'Emergencies do not give notice', desc: 'A single hospitalisation can cost ₦300,000–₦2,000,000. A dedicated health fund means you never have to choose between your family\'s health and your financial stability.' },
                { title: 'Your savings earn returns', desc: 'Unlike money left idle, your Span balance is professionally invested through SEC-regulated, Shariah-compliant instruments — growing every quarter while remaining accessible for care.' },
                { title: 'Prevention is dramatically cheaper than cure', desc: 'Regular telemedicine consultations and routine check-ups catch conditions early. Treating hypertension early costs a fraction of treating its complications.' },
              ].map(f => (
                <div key={f.title} className="flex gap-4 p-4 rounded-xl hover:bg-white border border-transparent hover:border-span-teal/15 transition-all">
                  <div className="w-2 h-2 rounded-full bg-span-teal flex-shrink-0 mt-2.5" />
                  <div>
                    <h4 className="font-spartan font-bold text-[0.95rem] text-span-navy mb-1">{f.title}</h4>
                    <p className="font-poppins text-[0.78rem] text-span-navy/50 leading-[1.65]">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="card-teal p-8 space-y-6">
            <h3 className="font-spartan font-bold text-[1.3rem] text-span-navy">The cost of doing nothing</h3>
            {[
              { condition: 'Diabetes (annual)',       cost: '₦80,000 – ₦200,000' },
              { condition: 'Hypertension medication', cost: '₦36,000 – ₦120,000/yr' },
              { condition: 'CKD dialysis',            cost: '₦300,000 – ₦500,000/yr' },
              { condition: 'Single hospitalisation',  cost: '₦150,000 – ₦2,000,000' },
              { condition: 'Cancer treatment',        cost: '₦500,000 – ₦5,000,000+' },
            ].map(r => (
              <div key={r.condition} className="flex justify-between items-center py-3 border-b border-span-teal/10 last:border-0">
                <span className="font-poppins text-[0.83rem] text-span-navy/65">{r.condition}</span>
                <span className="font-spartan font-bold text-[0.9rem] text-span-teal">{r.cost}</span>
              </div>
            ))}
            <Link href="/contact" className="btn-primary w-full justify-center mt-4">
              Start Saving Today <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
