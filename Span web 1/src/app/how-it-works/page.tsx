import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { HOW_STEPS } from '@/lib/constants'

export const metadata: Metadata = { title: 'How It Works' }

export default function HowItWorksPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-span-light py-24 px-6 border-b border-span-teal/12">
        <div className="max-w-4xl mx-auto text-center">
          <div className="sec-label justify-center">The Process</div>
          <h1 className="sec-title mx-auto mb-4" style={{ maxWidth: 600 }}>
            Simple. Transparent. <em>Built for you.</em>
          </h1>
          <p className="sec-sub mx-auto" style={{ maxWidth: 540 }}>
            From your first deposit to your first consultation — here is exactly how Span Healthcare works, step by step, with no hidden steps and no fine print.
          </p>
        </div>
      </section>

      {/* Steps — vertical timeline */}
      <section className="bg-white py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-12">
            {HOW_STEPS.map((step, i) => (
              <div key={i} className="flex gap-8 items-start group">
                {/* Number + line */}
                <div className="flex flex-col items-center flex-shrink-0">
                  <div className="w-14 h-14 rounded-full border-2 border-span-teal/30 bg-span-light flex items-center justify-center group-hover:border-span-teal group-hover:bg-span-teal/8 transition-all">
                    <span className="font-spartan font-black text-[1.1rem] text-span-teal">{step.num}</span>
                  </div>
                  {i < HOW_STEPS.length - 1 && <div className="w-px flex-1 bg-span-teal/15 mt-3 min-h-[60px]" />}
                </div>
                {/* Content */}
                <div className="pb-4 pt-2">
                  <h2 className="font-spartan font-bold text-[1.5rem] text-span-navy mb-3">{step.title}</h2>
                  <p className="font-poppins text-[0.92rem] text-span-navy/55 leading-[1.78] max-w-xl">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 card-teal p-8 text-center">
            <h3 className="font-spartan font-bold text-[1.4rem] text-span-navy mb-3">Ready to start?</h3>
            <p className="font-poppins text-[0.88rem] text-span-navy/55 mb-6 max-w-md mx-auto">Open your Span health savings account in minutes. Your first deposit can be as low as ₦5,000.</p>
            <Link href="/contact" className="btn-primary">
              Open Account Now <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
