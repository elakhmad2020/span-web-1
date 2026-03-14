import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { TESTIMONIALS } from '@/lib/constants'

export const metadata: Metadata = { title: 'Stories' }

export default function StoriesPage() {
  return (
    <>
      <section className="bg-span-light py-24 px-6 border-b border-span-teal/12">
        <div className="max-w-4xl mx-auto text-center">
          <div className="sec-label justify-center">Member Stories</div>
          <h1 className="sec-title mx-auto mb-4">Real people. <em>Real impact.</em></h1>
          <p className="sec-sub mx-auto max-w-xl">Hear from Span members who have experienced what it means to have their health and wealth secured in one place.</p>
        </div>
      </section>

      <section className="bg-white py-24 px-6">
        <div className="max-w-5xl mx-auto space-y-8">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="card flex flex-col md:flex-row gap-8 items-start">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-span-teal to-span-teal2 flex items-center justify-center font-spartan font-black text-[1.4rem] text-white">
                  {t.initials}
                </div>
              </div>
              <div>
                <div className="font-spartan text-[2.5rem] text-span-teal/40 leading-none mb-2">&ldquo;</div>
                <p className="font-poppins text-[0.95rem] italic text-span-navy/65 leading-[1.8] mb-4">{t.quote}</p>
                <div>
                  <div className="font-spartan font-bold text-span-navy">{t.name}</div>
                  <div className="font-poppins text-[0.75rem] text-span-navy/45">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-span-teal py-16 px-6 text-center">
        <h2 className="font-spartan font-bold text-[1.8rem] text-white mb-4">Become the next success story</h2>
        <p className="font-poppins text-white/75 mb-6 max-w-md mx-auto">Open your Span health savings account today and start building your own story of health and financial security.</p>
        <Link href="/contact" className="inline-flex items-center gap-2 bg-white text-span-teal font-spartan font-bold px-8 py-3.5 rounded-sm hover:bg-span-light transition-colors">
          Get Started <ArrowRight size={14} />
        </Link>
      </section>
    </>
  )
}
