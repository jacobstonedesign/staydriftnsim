'use client'

import { useState, useEffect } from 'react'

export default function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className="fixed top-0 z-50 w-full bg-[#0a0a0a] border-b-[3px] border-[#e61660]" style={{ overflow: 'visible' }}>
      <div className="max-w-[1568px] mx-auto px-6 lg:px-16" style={{ overflow: 'visible' }}>
        <div className="flex items-center justify-between h-[100px]" style={{ overflow: 'visible' }}>

          {/* Left nav */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-5 2xl:gap-7 flex-1 lg:pr-[90px] xl:pr-[200px] 2xl:pr-[210px]">
            <a href="#the-experience" className="text-white text-[16px] font-medium uppercase tracking-[0.35px] hover:text-[#e61660] transition-colors whitespace-nowrap" style={{ fontFamily: 'var(--font-body)' }}>
              The Experience
            </a>
            <a href="#the-setup" className="text-white text-[16px] font-medium uppercase tracking-[0.35px] hover:text-[#e61660] transition-colors whitespace-nowrap" style={{ fontFamily: 'var(--font-body)' }}>
              The Setup
            </a>
            <a href="#coaching" className="text-white text-[16px] font-medium uppercase tracking-[0.35px] hover:text-[#e61660] transition-colors whitespace-nowrap" style={{ fontFamily: 'var(--font-body)' }}>
              Coaching
            </a>
          </div>

          {/* Center logo — full size overhangs below the bar, scrolled/small size sits centered within it. Position only shifts on mobile, where the logo actually shrinks; desktop always stays at top-[24px]. */}
          <div className={`absolute left-1/2 -translate-x-1/2 flex-shrink-0 z-[60] ${scrolled ? 'top-[12px] lg:top-[24px]' : 'top-[24px]'}`} style={{ overflow: 'visible' }}>
            <a href="#">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/nav-logo-mark.svg"
                alt="STAYDRIFTN SIM"
                width={201}
                height={118}
                className={`transition-all duration-300 ${scrolled ? 'w-[130px] h-[76px] lg:w-[201px] lg:h-[118px]' : 'w-[201px] h-[118px]'}`}
                style={{ display: 'block' }}
              />
            </a>
          </div>

          {/* Right nav */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-5 2xl:gap-7 flex-1 lg:pl-[90px] xl:pl-[200px] 2xl:pl-[210px] justify-end">
            <a href="#pricing" className="text-white text-[16px] font-medium uppercase tracking-[0.35px] hover:text-[#e61660] transition-colors whitespace-nowrap" style={{ fontFamily: 'var(--font-body)' }}>
              Pricing
            </a>
            <a href="#faq" className="text-white text-[16px] font-medium uppercase tracking-[0.35px] hover:text-[#e61660] transition-colors whitespace-nowrap" style={{ fontFamily: 'var(--font-body)' }}>
              FAQ
            </a>
            <a href="#contact" className="text-white text-[16px] font-medium uppercase tracking-[0.35px] hover:text-[#e61660] transition-colors whitespace-nowrap" style={{ fontFamily: 'var(--font-body)' }}>
              Contact Us
            </a>
            <a
              href="https://instagram.com/staydriftn_sim"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex items-center justify-center hover:opacity-80 transition-opacity"
            >
              <img src="/icons/icon-instagram.svg" alt="Instagram" width={24} height={24} />
            </a>
            <div className="hidden min-[1400px]:block">
              <a
                href="#contact"
                className="btn-white whitespace-nowrap"
                style={{ paddingLeft: '32px', paddingRight: '32px', height: '36px', fontSize: '14px', fontWeight: 600 }}
              >
                BOOK NOW
              </a>
            </div>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden text-white p-2 ml-auto"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {mobileOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0a0a0a] px-8 py-8 flex flex-col">
          <div className="mb-6 w-10 h-[3px] bg-[#e61660]" />

          <div className="flex flex-col">
            {[
              ['#the-experience', 'The Experience'],
              ['#the-setup', 'The Setup'],
              ['#coaching', 'Coaching'],
              ['#pricing', 'Pricing'],
              ['#faq', 'FAQ'],
              ['#contact', 'Contact Us'],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className="group flex items-center gap-3 py-3 border-b border-white/5 hover:text-[#e61660] transition-colors"
                style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontStyle: 'italic', fontSize: '28px', letterSpacing: '1px', textTransform: 'uppercase', color: '#ffffff' }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#e61660] flex-shrink-0 opacity-40 group-hover:opacity-100 transition-opacity" />
                {label}
              </a>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3">
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="btn-pink flex items-center justify-center w-full"
              style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '15px', height: '52px' }}
            >
              BOOK NOW
            </a>
            <a
              href="https://instagram.com/staydriftn_sim"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 py-3 text-white/50 hover:text-white transition-colors"
              style={{ fontFamily: 'var(--font-body)', fontSize: '13px', fontWeight: 500 }}
            >
              <img src="/icons/icon-instagram.svg" alt="" width={16} height={16} />
              @staydriftn_sim
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
