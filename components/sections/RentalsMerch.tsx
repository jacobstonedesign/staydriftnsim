export default function RentalsMerch() {
  return (
    <section className="grid-paper-thesetup relative pt-24 px-6 lg:px-16 overflow-hidden">
      <div className="relative max-w-[1400px] mx-auto grid lg:grid-cols-2 gap-2 lg:gap-12 lg:items-stretch">
        <div className="fade-up text-center lg:text-left pb-6 lg:pb-24 flex flex-col items-center lg:items-start justify-center">
          <h2
            className="section-title text-black mb-6 text-[48px] leading-[52px] lg:text-[72px] lg:leading-[72px]"
            style={{ letterSpacing: '3.6px' }}
          >
            RENTALS + MERCH
          </h2>
          <p className="text-black mb-8 mx-auto lg:mx-0 text-[18px] lg:text-[20px]" style={{ fontFamily: 'var(--font-body)', lineHeight: 1.6, maxWidth: '580px' }}>
            Our sister brand offers drift car rentals and tuition at Okinawa Multifield Motorsports, plus a growing range of merch including gloves, apparel and more. Whether you want to take what you&apos;ve learned in the sim and put it into a real car, or just rep the brand - they&apos;ve got you covered.
          </p>
          <a
            href="https://staydriftn.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cyan inline-flex"
            style={{ fontFamily: 'var(--font-body)', height: '60px', width: '283px' }}
          >
            FIND OUT MORE
            <img src="/icons/icon-arrow-black.svg" alt="" className="w-4 h-4 ml-2" />
          </a>
        </div>

        <div className="fade-up relative aspect-[1575/1179] lg:aspect-auto lg:h-auto" style={{ transitionDelay: '0.1s' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/lock-up-rentals.png"
            alt="StayDriftn rental car and merch gloves"
            className="absolute right-0 bottom-0 w-full h-full lg:h-auto object-contain"
            style={{ objectPosition: 'right bottom' }}
          />
        </div>
      </div>
    </section>
  )
}
