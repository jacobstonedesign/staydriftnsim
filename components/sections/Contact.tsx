'use client'

import React, { useState, FormEvent } from 'react'

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('loading')

    const form = e.currentTarget
    const data = {
      firstName: (form.elements.namedItem('firstName') as HTMLInputElement).value,
      email: (form.elements.namedItem('email') as HTMLInputElement).value,
      phone: (form.elements.namedItem('phone') as HTMLInputElement).value,
      message: (form.elements.namedItem('message') as HTMLTextAreaElement).value,
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (res.ok) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const inputClass = 'w-full rounded-lg px-4 focus:outline-none focus:ring-2 focus:ring-[#e61660] transition-all text-sm'
  const inputStyle: React.CSSProperties = {
    fontFamily: 'var(--font-body)',
    border: '1px solid rgba(0,0,0,0.15)',
    height: '50px',
    backgroundColor: '#ffffff',
    color: '#000000',
  }

  return (
    <section id="contact" className="relative overflow-hidden py-24 px-6 lg:px-16 bg-black">
      <div className="max-w-[1312px] mx-auto">
        <h2
          className="section-title text-white text-center mb-14 fade-up text-[48px] lg:text-[72px]"
          style={{ letterSpacing: '3.6px' }}
        >
          CONTACT US
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Left — Form */}
          <div className="fade-up">
            <h3
              className="text-white mb-6"
              style={{ fontFamily: 'var(--font-display)', fontSize: '36px', letterSpacing: '0.75px' }}
            >
              SEND US A MESSAGE
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="firstName" className="block mb-2" style={{ fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '18px', color: 'rgba(255,255,255,0.8)' }}>
                  First Name
                </label>
                <input id="firstName" name="firstName" type="text" required placeholder="Takumi Fujiwara" className={inputClass} style={inputStyle} />
              </div>

              <div>
                <label htmlFor="email" className="block mb-2" style={{ fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '18px', color: 'rgba(255,255,255,0.8)' }}>
                  Email
                </label>
                <input id="email" name="email" type="email" required placeholder="tofuya@example.com" className={inputClass} style={inputStyle} />
              </div>

              <div>
                <label htmlFor="phone" className="block mb-2" style={{ fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '18px', color: 'rgba(255,255,255,0.8)' }}>
                  Phone
                </label>
                <input id="phone" name="phone" type="tel" placeholder="090-1234-5678" className={inputClass} style={inputStyle} />
              </div>

              <div>
                <label htmlFor="message" className="block mb-2" style={{ fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '18px', color: 'rgba(255,255,255,0.8)' }}>
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell us about your questions or booking request..."
                  className={`${inputClass} resize-none py-3`}
                  style={{ ...inputStyle, height: 'auto' }}
                />
              </div>

              <button
                type="submit"
                disabled={status === 'loading'}
                className="btn-pink w-full disabled:opacity-60"
                style={{ fontFamily: 'var(--font-body)', height: '60px' }}
              >
                {status === 'loading' ? 'SENDING...' : 'SEND MESSAGE'}
              </button>

              {status === 'success' && (
                <p className="text-[#69fd45] text-sm text-center" style={{ fontFamily: 'var(--font-body)' }}>
                  Message sent! We&apos;ll be in touch soon.
                </p>
              )}
              {status === 'error' && (
                <p className="text-red-400 text-sm text-center" style={{ fontFamily: 'var(--font-body)' }}>
                  Something went wrong. Please try again or reach out on Instagram.
                </p>
              )}
            </form>
          </div>

          {/* Right — Details + map */}
          <div className="fade-up flex flex-col gap-6" style={{ transitionDelay: '0.1s' }}>
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <div className="w-[48px] h-[48px] flex items-center justify-center flex-shrink-0 rounded-[14px]" style={{ backgroundColor: 'rgba(0,217,255,0.1)', border: '1px solid rgba(0,217,255,0.3)' }}>
                  <img src="/icons/icon-instagram.svg" alt="Instagram" width={20} height={20} />
                </div>
                <div>
                  <p style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '18px', color: '#ffffff' }}>Instagram</p>
                  <a
                    href="https://instagram.com/staydriftn_sim"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#e61660] transition-colors"
                    style={{ fontFamily: 'var(--font-body)', fontWeight: 800, fontSize: '16px', color: 'rgba(255,255,255,0.9)' }}
                  >
                    @staydriftn_sim
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-[48px] h-[48px] flex items-center justify-center flex-shrink-0 rounded-[14px]" style={{ backgroundColor: 'rgba(0,217,255,0.1)', border: '1px solid rgba(0,217,255,0.3)' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00d9ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <p style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '18px', color: '#ffffff' }}>Location</p>
                  <p style={{ fontFamily: 'var(--font-body)', fontWeight: 800, fontSize: '16px', color: 'rgba(255,255,255,0.9)' }}>Okinawa, Japan</p>
                </div>
              </div>
            </div>

            <div
              className="overflow-hidden flex-1"
              style={{ borderRadius: '14px', border: '1px solid rgba(255,255,255,0.2)', minHeight: '280px', background: 'linear-gradient(152deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)' }}
            >
              <iframe
                src="https://maps.google.com/maps?q=Okinawa,+Japan&output=embed&z=10"
                width="100%"
                height="100%"
                style={{ border: 0, display: 'block', minHeight: '280px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Okinawa, Japan"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
