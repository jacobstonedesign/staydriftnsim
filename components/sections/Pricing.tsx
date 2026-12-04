const tiers = [
  {
    name: 'Pay Per Session',
    blurb: 'Show up, strap in, send it. Pay for your session on the day - no booking required. Available when you see our van at events and appearances.',
    price: '¥1,000',
    unit: 'For 7 mins playtime',
    features: [
      'Full access to the sim rig',
      'Coaching available',
      'Choice of car and track',
      'No experience needed',
      'Professional Simagic direct drive hardware',
      'No booking required - pay on the day',
      'Leaderboards and challenges',
      'Photo/video opportunities',
      'Suitable for all experience levels (120cm min. height)',
    ],
    cta: null,
  },
  {
    name: 'Private Booking',
    blurb: "Want the van at your place? We'll come to you. Flat rate covers a set number of hours with unlimited sessions for your group - perfect for birthdays, garden parties, or private gatherings. Get in touch with your date and location for a quote.",
    price: '¥10,000',
    unit: 'per hour',
    features: [
      'Van comes to your location',
      'Full exclusive use of the rig',
      'Unlimited sessions for your group',
      'Coaching available throughout',
      'Setup and packdown included',
      'As many drivers as you want',
      'Choice of cars and tracks',
      'Available anywhere in Okinawa (delivery surcharges apply)',
    ],
    cta: 'REQUEST BOOKING',
  },
  {
    name: 'Events/Partnerships',
    blurb: "Running a drift day, car meet, or festival? We'll bring the van for the full event. Branded setup, unlimited sessions for your attendees, social content opportunities. Contact us to discuss.",
    price: '¥POA',
    unit: 'cost per event',
    features: [
      'Full day van attendance',
      'Unlimited sessions for attendees',
      'Branded setup available',
      'Coaching available throughout',
      'Social media coverage',
      'Available for events across Okinawa',
      'Flexible packages to suit your event',
    ],
    cta: 'BOOK NOW',
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="grid-paper-thesetup relative pt-16 pb-28 px-6 lg:px-16">
      <div className="max-w-[1200px] mx-auto">
        <h2
          className="section-title text-black text-center mb-8 lg:mb-16 fade-up text-[40px] leading-[44px] lg:text-[56px] lg:leading-[56px]"
          style={{ letterSpacing: '3.6px' }}
        >
          PRICING
        </h2>

        <div className="grid lg:grid-cols-3 gap-6 items-start">
          {tiers.map((tier, i) => (
            <div
              key={tier.name}
              className={`fade-up bg-white border-2 border-black/80 rounded-[10px] px-4 py-4 lg:px-5 lg:pt-5 lg:pb-10 flex flex-col ${i === 1 ? 'lg:-mt-6' : ''}`}
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <h3
                className="text-black mb-2 uppercase text-[24px] leading-[26px] lg:text-[30px] lg:leading-[32px]"
                style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, letterSpacing: '0.5px' }}
              >
                {tier.name}
              </h3>
              <p className="text-black mb-4 text-[14px] lg:text-[15px]" style={{ fontFamily: 'var(--font-body)', lineHeight: 1.5 }}>
                {tier.blurb}
              </p>

              <div className="bg-[#f8fafc] border border-black/10 rounded-[8px] px-4 py-3 lg:px-5 lg:py-4 mb-4 flex flex-col gap-1">
                <p className="text-[30px] leading-[32px] lg:text-[36px] lg:leading-[36px]" style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: '#000' }}>{tier.price}</p>
                <p className="text-[14px] lg:text-[15px]" style={{ fontFamily: 'var(--font-body)', fontWeight: 600, color: 'rgba(0,0,0,0.7)' }}>{tier.unit}</p>
              </div>

              <p className="mb-2 text-[14px]" style={{ fontFamily: 'var(--font-body)', fontWeight: 800, color: 'rgba(0,0,0,0.8)' }}>
                WHAT&apos;S INCLUDED
              </p>
              <ul className="flex flex-col gap-2 mb-5">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-[7px]">
                    <img src="/icons/icon-check-black.svg" alt="" className="w-[16px] h-[16px] mt-[2px] flex-shrink-0" />
                    <span className="text-[14px]" style={{ fontFamily: 'var(--font-body)', color: 'rgba(0,0,0,0.7)', lineHeight: 1.4 }}>{f}</span>
                  </li>
                ))}
              </ul>

              {tier.cta && (
                <a href="#contact" className="btn-pink mt-auto w-full" style={{ fontFamily: 'var(--font-body)', height: '46px', fontSize: '15px' }}>
                  {tier.cta}
                  <img src="/icons/icon-arrow-white2.svg" alt="" className="w-4 h-4 ml-1" />
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
