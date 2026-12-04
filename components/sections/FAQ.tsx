'use client'

import { useState } from 'react'

const faqs = [
  {
    q: 'Do I need any experience?',
    a: 'None at all. Sessions are designed for complete beginners through to experienced drifters, and coaching is included with every booking so you always know what to work on.',
  },
  {
    q: 'How long is a session?',
    a: 'Pay-per-session gives you 7 minutes of playtime. Private bookings and events are charged by the hour with unlimited sessions for your group during that time.',
  },
  {
    q: 'Can you come to our event?',
    a: "Yes - the van travels to drift days, car meets, and festivals across Okinawa. Check out our Events/Partnerships package or get in touch with your date and location.",
  },
  {
    q: 'Is it suitable for kids?',
    a: "Yes, as long as they're tall enough to comfortably reach the pedals - around 120cm minimum. Younger drivers are welcome with a parent or guardian nearby.",
  },
  {
    q: 'What language is instruction in?',
    a: "Coaching is delivered in English, with Japanese support available too - just keep in mind it's limited to our own conversational level rather than full fluency.",
  },
  {
    q: 'Where are you based?',
    a: "We're based in Okinawa, Japan. The sim is mobile - inside a fully kitted Kei Van - so we can bring it to you or you can catch us at events around the island.",
  },
  {
    q: 'How realistic is it compared to a real drift car?',
    a: "Closer than you'd think. Direct drive force feedback, a load cell brake, an H-pattern shifter with hydraulic handbrake, and a haptic feedback pad all combine to replicate real weight transfer and grip loss. It's a genuine training tool that pro drifters use to practice too.",
  },
  {
    q: 'How do I book?',
    a: "Pay-per-session doesn't need a booking - just show up when you see the van. For private bookings or events, send us a message through the contact form below with your date and location.",
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="bg-white relative py-24 px-6 lg:px-16 overflow-hidden">
      {/* Corner decorations — desktop */}
      <div className="hidden lg:block absolute top-0 left-0 pointer-events-none" style={{ transform: 'rotate(180deg)', width: '232px' }}>
        <div className="relative" style={{ width: '232px', height: '54px' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/faq-corner-decoration.svg" alt="" className="absolute top-0 left-0 w-full" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/faq-corner-button.svg" alt="" className="absolute top-0" style={{ left: '87%', width: '40%' }} />
        </div>
      </div>
      <div className="hidden lg:block absolute bottom-0 right-0 pointer-events-none" style={{ width: '232px', height: '54px' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/faq-corner-decoration.svg" alt="" className="absolute top-0 left-0 w-full" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/faq-corner-button.svg" alt="" className="absolute top-0" style={{ left: '87%', width: '40%' }} />
      </div>

      {/* Corner decorations — mobile */}
      <div className="lg:hidden absolute top-0 left-0 pointer-events-none" style={{ transform: 'rotate(180deg)', width: '220px' }}>
        <div className="relative" style={{ width: '220px', height: '51px' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/faq-corner-top-a.svg" alt="" className="absolute top-0 left-0 w-full" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/faq-corner-top-b.svg" alt="" className="absolute top-0" style={{ left: '87%', width: '40%' }} />
        </div>
      </div>
      <div className="lg:hidden absolute bottom-0 right-0 pointer-events-none" style={{ width: '220px', height: '51px' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/faq-corner-bottom-a.svg" alt="" className="absolute top-0 left-0 w-full" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/faq-corner-bottom-b.svg" alt="" className="absolute top-0" style={{ left: '87%', width: '40%' }} />
      </div>

      <div className="max-w-[1440px] mx-auto text-center mb-14 fade-up">
        <h2
          className="section-title text-black mb-4 text-[48px] leading-[52px] lg:text-[72px] lg:leading-[72px]"
          style={{ letterSpacing: '3.6px' }}
        >
          FREQUENTLY ASKED QUESTIONS
        </h2>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: '18px', color: 'rgba(0,0,0,0.7)' }}>
          Everything you need to know
        </p>
      </div>

      <div className="max-w-[864px] mx-auto fade-up">
        {faqs.map((item, i) => {
          const open = openIndex === i
          return (
            <div key={item.q} className="border-b border-black/20">
              <button
                onClick={() => setOpenIndex(open ? null : i)}
                className="w-full flex items-center justify-between py-6 text-left"
              >
                <span style={{ fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '21px', color: '#000' }}>
                  {item.q}
                </span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/icons/icon-chevron-faq.svg"
                  alt=""
                  className="flex-shrink-0 ml-4 transition-transform duration-300"
                  style={{ width: '24px', height: '16px', transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}
                />
              </button>
              <div
                className="accordion-content"
                style={{ maxHeight: open ? '240px' : '0px' }}
              >
                <p className="pb-6 pr-10" style={{ fontFamily: 'var(--font-body)', fontSize: '17px', color: 'rgba(0,0,0,0.7)', lineHeight: 1.6 }}>
                  {item.a}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
