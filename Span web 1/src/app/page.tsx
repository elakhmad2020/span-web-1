import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ChevronRight } from 'lucide-react'
import { SERVICES, TESTIMONIALS, HOW_STEPS, HEALTH_STATS } from '@/lib/constants'

export const metadata: Metadata = { title: 'Home' }

// ── ICON COMPONENT ──
function Icon({ type, size = 20, color = '#3d9cb0' }: { type: string, size?: number, color?: string }) {
  const p = { width: size, height: size, viewBox: '0 0 20 20', fill: 'none', stroke: color, strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  const icons: Record<string, React.ReactNode> = {
    save:   <svg {...p}><rect x="2" y="2" width="16" height="16" rx="2"/><line x1="10" y1="5" x2="10" y2="15"/><line x1="5" y1="10" x2="15" y2="10"/></svg>,
    grow:   <svg {...p}><polyline points="2,14 6,9 10,11 18,4"/><polyline points="14,4 18,4 18,8"/></svg>,
    care:   <svg {...p}><path d="M10 17S2 12 2 7a4 4 0 017-2.65A4 4 0 0118 7c0 5-8 10-8 10z"/></svg>,
    meds:   <svg {...p}><rect x="3" y="2" width="14" height="16" rx="2"/><line x1="6" y1="8" x2="14" y2="8"/><line x1="10" y1="6" x2="10" y2="10"/><line x1="6" y1="13" x2="14" y2="13"/></svg>,
    wallet: <svg {...p}><rect x="2" y="5" width="16" height="12" rx="1"/><path d="M2 9h16"/><circle cx="15" cy="14" r="1" fill={color}/></svg>,
    chart:  <svg {...p}><rect x="3" y="10" width="3" height="7" rx="1"/><rect x="8.5" y="6" width="3" height="11" rx="1"/><rect x="14" y="3" width="3" height="14" rx="1"/></svg>,
    screen: <svg {...p}><rect x="2" y="3" width="16" height="12" rx="1"/><line x1="8" y1="19" x2="12" y2="19"/><line x1="10" y1="15" x2="10" y2="19"/></svg>,
    network:<svg {...p}><circle cx="10" cy="10" r="2.5"/><circle cx="4" cy="4" r="1.5"/><circle cx="16" cy="4" r="1.5"/><circle cx="4" cy="16" r="1.5"/><circle cx="16" cy="16" r="1.5"/><line x1="5.5" y1="5.5" x2="8" y2="8"/><line x1="14.5" y1="5.5" x2="12" y2="8"/><line x1="5.5" y1="14.5" x2="8" y2="12"/><line x1="14.5" y1="14.5" x2="12" y2="12"/></svg>,
    truck:  <svg {...p}><rect x="1" y="6" width="12" height="10" rx="1"/><path d="M13 9h3l3 4v3h-6V9z"/><circle cx="5" cy="18" r="1.5"/><circle cx="15" cy="18" r="1.5"/></svg>,
    corp:   <svg {...p}><rect x="2" y="7" width="16" height="11" rx="1"/><path d="M6 7V5a4 4 0 018 0v2"/><line x1="10" y1="11" x2="10" y2="14"/><line x1="8" y1="13" x2="12" y2="13"/></svg>,
    shield: <svg {...p}><path d="M10 2L3 5v5c0 4.5 3 8 7 9 4-1 7-4.5 7-9V5l-7-3z"/></svg>,
    mosque: <svg {...p}><path d="M10 2L3 5v5c0 4.5 3 8 7 9 4-1 7-4.5 7-9V5l-7-3z"/><circle cx="10" cy="9" r="2"/></svg>,
    lock:   <svg {...p}><rect x="4" y="9" width="12" height="9" rx="2"/><path d="M7 9V6a3 3 0 016 0v3"/></svg>,
    check:  <svg {...p}><polyline points="4,10 8,14 16,6"/></svg>,
    globe:  <svg {...p}><circle cx="10" cy="10" r="8"/><line x1="2" y1="10" x2="18" y2="10"/><path d="M10 2c-3 3-4 5-4 8s1 5 4 8M10 2c3 3 4 5 4 8s-1 5-4 8"/></svg>,
    arrow:  <svg {...p}><path d="M1 10h18M10 3l7 7-7 7"/></svg>,
  }
  return <>{icons[type] ?? null}</>
}

const serviceIcons = ['wallet','chart','screen','network','truck','corp']

export default function HomePage() {
  return (
    <>
      {/* ═══ HERO ═══ */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-white">
        {/* Grid bg */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(61,156,176,.055)_1px,transparent_1px),linear-gradient(90deg,rgba(61,156,176,.055)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,black_30%,transparent_100%)]" />
        {/* Glow */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-radial-[at_70%_30%] from-span-teal/10 to-transparent pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 font-poppins text-[0.68rem] tracking-[0.17em] uppercase text-span-teal border border-span-teal/25 bg-span-teal/5 px-3.5 py-1.5 rounded-sm mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-span-teal animate-[pulseDot_2s_infinite]" />
              Smart Healthcare Funding · Nigeria
            </div>

            <h1 className="font-spartan font-bold text-span-navy mb-6 leading-[1.05]" style={{ fontSize: 'clamp(2.2rem,4vw,3.4rem)' }}>
              Healthcare That<br />
              <span className="text-span-teal">Grows Your Wealth</span>
            </h1>

            <p className="font-poppins text-[1rem] font-light text-span-navy/60 leading-[1.78] max-w-lg mb-8">
              Your health costs will rise. As you age, medications become routine. Diabetes, hypertension, and kidney disease build quietly over years. A dedicated health savings account means you are never caught unprepared. Start small. Build consistently.
            </p>

            <div className="flex flex-wrap gap-3 mb-12">
              <Link href="/contact" className="btn-primary">
                Start Saving Today <ArrowRight size={15} />
              </Link>
              <Link href="/how-it-works" className="btn-outline">
                See How It Works
              </Link>
            </div>

            {/* KPIs */}
            <div className="flex gap-8 pt-8 border-t border-span-teal/12">
              {[
                { val: '1 in 4', label: 'Nigerian Adults\nHave Hypertension' },
                { val: '4×',     label: 'Integrated\nServices' },
                { val: '100%',   label: 'Halal\nCompliant' },
              ].map(k => (
                <div key={k.label}>
                  <div className="font-spartan font-extrabold text-[1.8rem] text-span-navy leading-none">
                    {k.val}
                  </div>
                  <div className="font-poppins text-[0.68rem] text-span-navy/40 uppercase tracking-wide mt-1 whitespace-pre-line">
                    {k.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — hero image */}
          <div className="relative hidden lg:block">
            <div className="relative h-[500px] rounded-2xl overflow-hidden border border-span-teal/15 shadow-2xl shadow-span-teal/10">
              <Image
                src="https://images.unsplash.com/photo-1609220136736-443140cffec6?w=900&q=85&fit=crop"
                alt="Nigerian family with health savings"
                fill className="object-cover"
              />
            </div>
            {/* Floating stat card */}
            <div className="absolute -bottom-5 -left-5 bg-white border border-span-teal/18 rounded-xl p-4 shadow-xl flex items-center gap-4">
              <div className="text-center px-3">
                <div className="font-spartan font-bold text-[1.4rem] text-span-navy">₦48,500</div>
                <div className="font-poppins text-[0.6rem] text-span-navy/40 uppercase tracking-wide">Health Balance</div>
              </div>
              <div className="w-px h-10 bg-span-teal/15" />
              <div className="text-center px-3">
                <div className="font-spartan font-bold text-[1.4rem] text-span-teal">+8.4%</div>
                <div className="font-poppins text-[0.6rem] text-span-navy/40 uppercase tracking-wide">Quarterly Returns</div>
              </div>
              <div className="w-px h-10 bg-span-teal/15" />
              <div className="text-center px-3">
                <div className="font-spartan font-bold text-[1.4rem] text-span-navy">100%</div>
                <div className="font-poppins text-[0.6rem] text-span-navy/40 uppercase tracking-wide">Halal Certified</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FEATURES STRIP ═══ */}
      <div className="bg-white border-y border-span-teal/10">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 divide-x divide-span-teal/10">
          {[
            { icon: 'save',    title: 'Health Savings',    sub: 'Deposit anytime, earn always' },
            { icon: 'chart',   title: 'Ethical Investment', sub: '0% riba · SEC regulated' },
            { icon: 'screen',  title: 'Telemedicine',       sub: 'Doctors on demand, 24/7' },
            { icon: 'network', title: '50+ Providers',      sub: '20–40% off · No approvals' },
            { icon: 'truck',   title: 'Drug Delivery',      sub: 'Prescriptions to your door' },
          ].map(f => (
            <div key={f.title} className="flex items-center gap-3 px-6 py-5 hover:bg-span-light transition-colors duration-200">
              <div className="w-9 h-9 rounded-lg bg-span-teal/8 border border-span-teal/15 flex items-center justify-center flex-shrink-0">
                <Icon type={f.icon} size={16} />
              </div>
              <div>
                <div className="font-spartan font-semibold text-[0.88rem] text-span-navy">{f.title}</div>
                <div className="font-poppins text-[0.7rem] text-span-navy/45">{f.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ═══ WHY YOU NEED THIS ═══ */}
      <section className="bg-span-light py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="sec-label justify-center">Why It Matters</div>
            <h2 className="sec-title">Your health costs will rise.<br /><em>Will your savings?</em></h2>
            <p className="sec-sub mx-auto">Nigeria is facing a quiet chronic disease crisis. Diabetes, hypertension, CKD, and cancer are no longer diseases of old age. The cost of managing them is real, ongoing, and significant.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {HEALTH_STATS.map((s, i) => (
              <div key={i} className="card group">
                <div className="absolute inset-x-0 top-0 h-[3px] rounded-t-xl bg-gradient-to-r from-span-teal to-span-teal2 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="font-spartan font-extrabold text-[1.8rem] text-span-teal leading-none mb-1">{s.stat}</div>
                <div className="font-spartan font-bold text-[0.95rem] text-span-navy mb-2">{s.title}</div>
                <p className="font-poppins text-[0.78rem] text-span-navy/50 leading-[1.65]">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 bg-gradient-to-r from-span-teal/10 to-span-lighter border border-span-teal/18 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <div className="font-spartan font-bold text-[1.2rem] text-span-navy mb-2">A health savings account is not a luxury. It is a necessity.</div>
              <p className="font-poppins text-[0.85rem] text-span-navy/55 max-w-xl">Even ₦5,000 a month, consistently saved and earning returns, builds a meaningful buffer against the inevitable costs of aging and illness.</p>
            </div>
            <Link href="/why-span" className="btn-primary flex-shrink-0">
              Learn Why <ChevronRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ HOW IT WORKS ═══ */}
      <section className="bg-white py-24 px-6" id="hiw">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="sec-label">How It Works</div>
              <h2 className="sec-title">One platform, <em>four pillars</em></h2>
            </div>
            <p className="sec-sub md:max-w-sm mt-0">Everything you need to save, invest, consult, and access care — seamlessly in one account.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-span-teal/12 rounded-xl overflow-hidden divide-x divide-y divide-span-teal/10">
            {HOW_STEPS.map((step, i) => (
              <div key={i} className="bg-white p-8 hover:bg-span-light transition-colors group">
                <div className="font-spartan font-black text-[3rem] text-span-teal/12 leading-none mb-3 group-hover:text-span-teal/22 transition-colors">{step.num}</div>
                <div className="w-9 h-9 rounded-lg bg-span-teal/8 border border-span-teal/15 flex items-center justify-center mb-4">
                  <Icon type={['save','grow','care','meds'][i]} size={16} />
                </div>
                <h3 className="font-spartan font-bold text-[1.05rem] text-span-navy mb-2">{step.title}</h3>
                <p className="font-poppins text-[0.8rem] text-span-navy/50 leading-[1.65]">{step.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/how-it-works" className="btn-outline">
              Full breakdown <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ SERVICES GRID ═══ */}
      <section className="bg-span-light py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="sec-label">Our Services</div>
          <h2 className="sec-title mb-10">Built for every aspect of your <em>health journey</em></h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((svc, i) => (
              <Link key={i} href={svc.href} className="card group relative overflow-hidden block">
                <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-span-teal to-span-teal2 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="tag">{svc.tag}</div>
                <div className="w-11 h-11 rounded-xl bg-span-teal/8 border border-span-teal/15 flex items-center justify-center mb-4">
                  <Icon type={serviceIcons[i]} size={18} />
                </div>
                <h3 className="font-spartan font-bold text-[1.15rem] text-span-navy mb-2">{svc.title}</h3>
                <p className="font-poppins text-[0.82rem] text-span-navy/55 leading-[1.7] mb-4">{svc.desc}</p>
                <span className="font-poppins text-[0.75rem] font-semibold tracking-wide uppercase text-span-teal inline-flex items-center gap-1.5 group-hover:gap-3 transition-all">
                  Learn More <ChevronRight size={13} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ SPLIT — FAMILY ═══ */}
      <section className="bg-white py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative h-[440px] rounded-2xl overflow-hidden shadow-xl shadow-span-teal/10 border border-span-teal/12">
            <Image
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&q=85&fit=crop"
              alt="Nigerian family healthcare"
              fill className="object-cover"
            />
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm border border-span-teal/18 rounded-full px-4 py-1.5 font-poppins text-[0.65rem] font-semibold text-span-teal uppercase tracking-wide">
              For Families
            </div>
          </div>
          <div>
            <div className="sec-label">For Families</div>
            <h2 className="sec-title mb-4">Protect your family's health <em>and</em> their future</h2>
            <p className="sec-sub mb-8">As parents age, health costs rise sharply. Children need routine care. Medications become a monthly expense. A Span family health savings account means one pool of money — growing and ready — covers everyone.</p>
            <div className="space-y-4 mb-8">
              {[
                { title: 'Whole Family, One Account', desc: 'One Span account covers consultations, medications, specialist visits and hospitalisation for your entire household.' },
                { title: 'A Savings Buffer That Builds', desc: 'Regular deposits compound over time. In 3 years, consistent savings build a buffer that absorbs any health emergency without panic or debt.' },
              ].map(f => (
                <div key={f.title} className="flex gap-4 items-start p-4 rounded-xl border border-transparent hover:border-span-teal/15 hover:bg-span-light transition-all">
                  <div className="w-8 h-8 rounded-lg bg-span-teal/8 border border-span-teal/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon type="check" size={14} />
                  </div>
                  <div>
                    <h4 className="font-spartan font-bold text-[0.95rem] text-span-navy mb-1">{f.title}</h4>
                    <p className="font-poppins text-[0.78rem] text-span-navy/50 leading-[1.6]">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/contact" className="btn-primary">Start Family Plan <ArrowRight size={14} /></Link>
          </div>
        </div>
      </section>

      {/* ═══ STATS BAR ═══ */}
      <section className="bg-span-teal py-16 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.06)_1px,transparent_1px)] bg-[size:48px_48px]" />
        <div className="relative max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/20">
          {[
            { val: '50+',   label: 'Healthcare Providers' },
            { val: '4-in-1', label: 'Integrated Services' },
            { val: '8.4%',  label: 'Annual Halal Return' },
            { val: '24/7',  label: 'Telemedicine Access' },
          ].map(s => (
            <div key={s.label} className="text-center py-4 px-6">
              <div className="font-spartan font-black text-[2.6rem] text-white leading-none">{s.val}</div>
              <div className="font-poppins text-[0.72rem] text-white/70 uppercase tracking-widest mt-2">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ SPLIT — PROFESSIONALS ═══ */}
      <section className="bg-span-light py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="sec-label">For Professionals</div>
            <h2 className="sec-title mb-4">Healthcare benefits that <em>attract and retain</em> great talent</h2>
            <p className="sec-sub mb-8">Young professionals are increasingly managing chronic conditions — hypertension in their 30s, pre-diabetes, stress-related illness. Structured health savings means your team accesses care early and consistently.</p>
            <div className="space-y-4 mb-8">
              {[
                { title: 'Structured Benefits That Work', desc: 'Customisable group health savings plans for teams of 5 to 500. Employees set up in minutes and start building their health fund immediately.' },
                { title: 'Prevention Over Crisis', desc: 'Early access to telemedicine and routine care means health issues are caught before they escalate into expensive emergencies.' },
              ].map(f => (
                <div key={f.title} className="flex gap-4 items-start p-4 rounded-xl border border-transparent hover:border-span-teal/15 hover:bg-white transition-all">
                  <div className="w-8 h-8 rounded-lg bg-span-teal/8 border border-span-teal/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon type="check" size={14} />
                  </div>
                  <div>
                    <h4 className="font-spartan font-bold text-[0.95rem] text-span-navy mb-1">{f.title}</h4>
                    <p className="font-poppins text-[0.78rem] text-span-navy/50 leading-[1.6]">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/contact" className="btn-primary">Get Team Quote <ArrowRight size={14} /></Link>
          </div>
          <div className="relative h-[440px] rounded-2xl overflow-hidden shadow-xl shadow-span-teal/10 border border-span-teal/12">
            <Image
              src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=900&q=85&fit=crop"
              alt="Nigerian professionals at work"
              fill className="object-cover"
            />
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm border border-span-teal/18 rounded-full px-4 py-1.5 font-poppins text-[0.65rem] font-semibold text-span-teal uppercase tracking-wide">
              For Teams
            </div>
          </div>
        </div>
      </section>

      {/* ═══ TRUST BAR ═══ */}
      <div className="bg-span-lighter border-y border-span-teal/12 py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-8">
          {[
            { icon: 'mosque', text: 'Shariah-Board Certified' },
            { icon: 'shield', text: 'SEC-Regulated Investment' },
            { icon: 'lock',   text: 'NDPC Data Protection' },
            { icon: 'check',  text: 'Transparent Pricing' },
            { icon: 'globe',  text: 'Proudly Nigerian' },
          ].map((t, i) => (
            <div key={i} className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-span-teal/8 border border-span-teal/15 flex items-center justify-center">
                <Icon type={t.icon} size={15} />
              </div>
              <span className="font-poppins text-[0.78rem] font-medium text-span-navy/60">{t.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ═══ TESTIMONIALS ═══ */}
      <section className="bg-white py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="sec-label">Client Stories</div>
          <h2 className="sec-title mb-10">What our members <em>experience</em></h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="card">
                <div className="font-spartan text-[2rem] text-span-teal/50 leading-none mb-3">&ldquo;</div>
                <p className="font-poppins text-[0.88rem] italic text-span-navy/60 leading-[1.75] mb-5">{t.quote}</p>
                <div className="flex items-center gap-3 pt-4 border-t border-span-teal/10">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-span-teal to-span-teal2 flex items-center justify-center font-spartan font-bold text-white text-sm flex-shrink-0">
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-spartan font-semibold text-[0.85rem] text-span-navy">{t.name}</div>
                    <div className="font-poppins text-[0.7rem] text-span-navy/45">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/stories" className="btn-outline">Read all stories <ChevronRight size={14} /></Link>
          </div>
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section className="bg-gradient-to-br from-span-teal/10 to-span-lighter border-y border-span-teal/15 py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-radial-[at_50%_50%] from-span-teal/8 to-transparent pointer-events-none" />
        <div className="relative max-w-3xl mx-auto text-center">
          <div className="sec-label justify-center mb-4">
            <span className="w-5 h-px bg-span-teal" />Start Today<span className="w-5 h-px bg-span-teal" />
          </div>
          <h2 className="sec-title mb-4 mx-auto" style={{ maxWidth: 560 }}>
            Your health needs will grow.<br /><em>Your savings should too.</em>
          </h2>
          <p className="sec-sub mx-auto mb-8" style={{ maxWidth: 480 }}>
            Diabetes management costs ₦80,000–₦200,000 a year. Hypertension medication is lifelong. CKD treatment can reach ₦500,000. The average Nigerian spends 24 years in retirement without structured health coverage. Start today — even ₦5,000 a month builds a real safety net.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="btn-primary">
              Open Your Account Today <ArrowRight size={15} />
            </Link>
            <Link href="/services" className="btn-outline">Explore Services</Link>
          </div>
        </div>
      </section>
    </>
  )
}
