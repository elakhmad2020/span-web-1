'use client'

import { useState } from 'react'
import type { Metadata } from 'next'
import { ArrowRight, CheckCircle } from 'lucide-react'
import { BRAND } from '@/lib/constants'

const contactDetails = [
  {
    icon: 'pin',
    label: 'Office Address',
    value: BRAND.address,
  },
  {
    icon: 'phone',
    label: 'Phone',
    value: `${BRAND.phone1} · ${BRAND.phone2}`,
  },
  {
    icon: 'mail',
    label: 'Email',
    value: BRAND.email,
  },
  {
    icon: 'clock',
    label: 'Business Hours',
    value: BRAND.hours,
  },
]

function ContactIcon({ type }: { type: string }) {
  const p = { width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none' as const, stroke: '#3d9cb0', strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  if (type === 'pin')   return <svg {...p}><path d="M8 1a5 5 0 00-5 5c0 4 5 9 5 9s5-5 5-9a5 5 0 00-5-5z"/><circle cx="8" cy="6" r="2"/></svg>
  if (type === 'phone') return <svg {...p}><path d="M2 2h4l1.5 3.5L6 7s1.5 2.5 2 3 3 1.5 3 1.5l1.5-1.5L16 11.5V14h-2C5 14 2 5 2 2z" transform="scale(0.85) translate(1,1)"/></svg>
  if (type === 'mail')  return <svg {...p}><rect x="1" y="3" width="14" height="10" rx="1"/><polyline points="1,3 8,9 15,3"/></svg>
  return <svg {...p}><circle cx="8" cy="8" r="6"/><polyline points="8,5 8,8 10,9.5"/></svg>
}

const faqs = [
  {
    q: 'What is the minimum deposit to open a Span account?',
    a: 'You can open a Span health savings account with as little as ₦5,000. There is no mandatory monthly minimum — deposit at your own pace, weekly, monthly, or whenever you can.',
  },
  {
    q: 'Is my money safe? Can I withdraw it?',
    a: 'Yes. Your savings are always accessible. While your funds are invested to earn returns, you can withdraw for healthcare needs at any time. Your balance is yours — not locked, not hidden.',
  },
  {
    q: 'Is the investment really Shariah-compliant?',
    a: 'Absolutely. All deposits are invested through SEC-registered, Shariah-compliant instruments. There is no riba (interest), no investment in prohibited sectors, and all arrangements are reviewed by a dedicated Shariah board.',
  },
  {
    q: 'How do I pay for care at a provider in the network?',
    a: 'Simply present your Span account at any partner hospital, clinic, or pharmacy. The cost is deducted directly from your wallet — no cash, no reimbursement forms, no waiting.',
  },
  {
    q: 'Can my employer set up a plan for my team?',
    a: 'Yes. Span offers customisable corporate health savings plans for teams of 5 to 500. Employers can top up employee accounts and track team health utilisation through a dedicated dashboard.',
  },
  {
    q: 'How does telemedicine work?',
    a: 'Book a consultation through the Span platform, connect with a verified doctor via video, phone, or chat, and receive your prescription or referral instantly. Consultations start from ₦500, billed from your wallet.',
  },
]

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    // Simulate form submission — replace with real endpoint
    await new Promise(r => setTimeout(r, 1200))
    setLoading(false)
    setSubmitted(true)
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-span-light py-24 px-6 border-b border-span-teal/12">
        <div className="max-w-4xl mx-auto text-center">
          <div className="sec-label justify-center">Get In Touch</div>
          <h1 className="sec-title mx-auto mb-4">We are here to <em>help you</em></h1>
          <p className="sec-sub mx-auto max-w-xl">
            Have questions? Want to open an account? Looking to set up a corporate plan? Our team is ready. Reach out and we will get back to you within 24 hours.
          </p>
        </div>
      </section>

      {/* Form + details */}
      <section className="bg-white py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* Left — contact info */}
          <div>
            <div className="sec-label">Contact Details</div>
            <h2 className="sec-title mb-8">Find us <em>anytime</em></h2>

            <div className="space-y-5 mb-10">
              {contactDetails.map(d => (
                <div key={d.label} className="flex gap-4 p-4 rounded-xl border border-span-teal/12 hover:bg-span-light transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-span-teal/8 border border-span-teal/15 flex items-center justify-center flex-shrink-0">
                    <ContactIcon type={d.icon} />
                  </div>
                  <div>
                    <div className="font-poppins text-[0.65rem] font-semibold text-span-teal uppercase tracking-widest mb-0.5">{d.label}</div>
                    <div className="font-poppins text-[0.85rem] text-span-navy/70">{d.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick CTA panels */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="card-teal p-5">
                <h4 className="font-spartan font-bold text-span-navy mb-1.5">Open an Account</h4>
                <p className="font-poppins text-[0.75rem] text-span-navy/55 mb-3">Start with as little as ₦5,000. No paperwork, no queues.</p>
                <span className="font-poppins text-[0.72rem] font-semibold text-span-teal uppercase tracking-wide">Fill the form →</span>
              </div>
              <div className="card-teal p-5">
                <h4 className="font-spartan font-bold text-span-navy mb-1.5">Corporate Plans</h4>
                <p className="font-poppins text-[0.75rem] text-span-navy/55 mb-3">Plans for 5 to 500 employees. Talk to our team today.</p>
                <span className="font-poppins text-[0.72rem] font-semibold text-span-teal uppercase tracking-wide">Fill the form →</span>
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div>
            {submitted ? (
              <div className="card h-full flex flex-col items-center justify-center text-center gap-5 py-16">
                <CheckCircle size={48} className="text-span-teal" strokeWidth={1.5} />
                <h3 className="font-spartan font-bold text-[1.5rem] text-span-navy">Message Received</h3>
                <p className="font-poppins text-[0.88rem] text-span-navy/55 max-w-sm">
                  Thank you, {form.name.split(' ')[0]}. Our team will reach out within 24 hours. We look forward to helping you.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', subject: '', message: '' }) }}
                  className="btn-outline mt-2"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="card space-y-5">
                <h3 className="font-spartan font-bold text-[1.3rem] text-span-navy mb-2">Send us a message</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Full Name" required>
                    <input
                      type="text" required placeholder="Amina Ibrahim"
                      value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    />
                  </Field>
                  <Field label="Phone Number">
                    <input
                      type="tel" placeholder="08012345678"
                      value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                    />
                  </Field>
                </div>

                <Field label="Email Address" required>
                  <input
                    type="email" required placeholder="you@example.com"
                    value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  />
                </Field>

                <Field label="Subject">
                  <select value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}>
                    <option value="">Select a topic…</option>
                    <option>Open Personal Account</option>
                    <option>Corporate / Employer Plan</option>
                    <option>Become a Provider Partner</option>
                    <option>Investment Questions</option>
                    <option>Technical Support</option>
                    <option>Other</option>
                  </select>
                </Field>

                <Field label="Message" required>
                  <textarea
                    required rows={5} placeholder="Tell us how we can help you…"
                    value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  />
                </Field>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? 'Sending…' : <>Send Message <ArrowRight size={14} /></>}
                </button>

                <p className="font-poppins text-[0.68rem] text-span-navy/35 text-center">
                  Your information is protected in accordance with the NDPC Data Protection Act.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-span-light py-24 px-6 border-t border-span-teal/12">
        <div className="max-w-3xl mx-auto">
          <div className="sec-label">Common Questions</div>
          <h2 className="sec-title mb-10">Frequently asked <em>questions</em></h2>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white border border-span-teal/12 rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full text-left px-6 py-4 flex items-center justify-between gap-4 hover:bg-span-light transition-colors"
                >
                  <span className="font-spartan font-semibold text-[0.95rem] text-span-navy">{faq.q}</span>
                  <span className={`text-span-teal flex-shrink-0 transition-transform duration-200 ${openFaq === i ? 'rotate-45' : ''}`}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                      <line x1="8" y1="3" x2="8" y2="13"/><line x1="3" y1="8" x2="13" y2="8"/>
                    </svg>
                  </span>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5 border-t border-span-teal/8">
                    <p className="font-poppins text-[0.85rem] text-span-navy/55 leading-[1.75] pt-4">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label className="block font-poppins text-[0.72rem] font-semibold text-span-navy/60 uppercase tracking-widest mb-1.5">
        {label}{required && <span className="text-span-teal ml-0.5">*</span>}
      </label>
      <div className="[&_input]:w-full [&_input]:font-poppins [&_input]:text-[0.88rem] [&_input]:text-span-navy [&_input]:px-4 [&_input]:py-3 [&_input]:border [&_input]:border-span-teal/18 [&_input]:rounded-lg [&_input]:outline-none [&_input]:transition-all [&_input]:focus:border-span-teal [&_input]:focus:ring-2 [&_input]:focus:ring-span-teal/15 [&_input]:placeholder:text-span-navy/30
                    [&_textarea]:w-full [&_textarea]:font-poppins [&_textarea]:text-[0.88rem] [&_textarea]:text-span-navy [&_textarea]:px-4 [&_textarea]:py-3 [&_textarea]:border [&_textarea]:border-span-teal/18 [&_textarea]:rounded-lg [&_textarea]:outline-none [&_textarea]:transition-all [&_textarea]:focus:border-span-teal [&_textarea]:focus:ring-2 [&_textarea]:focus:ring-span-teal/15 [&_textarea]:placeholder:text-span-navy/30 [&_textarea]:resize-none
                    [&_select]:w-full [&_select]:font-poppins [&_select]:text-[0.88rem] [&_select]:text-span-navy [&_select]:px-4 [&_select]:py-3 [&_select]:border [&_select]:border-span-teal/18 [&_select]:rounded-lg [&_select]:outline-none [&_select]:transition-all [&_select]:focus:border-span-teal [&_select]:bg-white [&_select]:appearance-none">
        {children}
      </div>
    </div>
  )
}
