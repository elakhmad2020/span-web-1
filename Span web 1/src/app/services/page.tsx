import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SERVICES } from '@/lib/constants'

export const metadata: Metadata = { title: 'Services' }

export default function ServicesPage() {
  return (
    <>
      <section className="bg-span-light py-24 px-6 border-b border-span-teal/12">
        <div className="max-w-4xl mx-auto text-center">
          <div className="sec-label justify-center">Our Services</div>
          <h1 className="sec-title mx-auto mb-4">Everything you need,<br /><em>one platform.</em></h1>
          <p className="sec-sub mx-auto max-w-xl">Six integrated services designed to cover every aspect of your health and financial wellbeing — from saving and investing to consulting, visiting, and receiving your medications.</p>
        </div>
      </section>

      <section className="bg-white py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((svc, i) => (
            <div key={i} id={svc.href.split('#')[1]} className="card group relative overflow-hidden">
              <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-span-teal to-span-teal2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="tag">{svc.tag}</div>
              <h2 className="font-spartan font-bold text-[1.4rem] text-span-navy mb-3">{svc.title}</h2>
              <p className="font-poppins text-[0.88rem] text-span-navy/55 leading-[1.75] mb-6">{svc.desc}</p>
              <Link href="/contact" className="font-poppins text-[0.75rem] font-semibold tracking-wide uppercase text-span-teal inline-flex items-center gap-2 hover:gap-4 transition-all">
                Get Started <ArrowRight size={13} />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-span-teal py-16 px-6 text-center">
        <h2 className="font-spartan font-bold text-[1.8rem] text-white mb-4">Not sure which plan is right for you?</h2>
        <p className="font-poppins text-white/75 mb-6 max-w-md mx-auto">Talk to our team. We will walk you through the right combination of services for your needs and budget.</p>
        <Link href="/contact" className="inline-flex items-center gap-2 bg-white text-span-teal font-spartan font-bold px-8 py-3.5 rounded-sm hover:bg-span-light transition-colors">
          Talk to Us <ArrowRight size={14} />
        </Link>
      </section>
    </>
  )
}
