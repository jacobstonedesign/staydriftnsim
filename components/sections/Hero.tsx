export default function Hero() {
  return (
    <section className="relative flex items-center justify-center overflow-hidden" style={{ height: 'calc(100vh - 100px)', minHeight: '640px' }}>
      {/* Background photo */}
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero-bg.jpg"
          alt="StayDriftn Sim mobile drift simulator van"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.4) 24%, rgba(0,0,0,0.4) 41%, rgba(0,0,0,0.4) 73%, rgba(0,0,0,0.55) 81.5%, rgba(0,0,0,0.65) 100%)' }}
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(30.95deg, rgba(0,217,255,0.1) 0%, rgba(0,0,0,0) 50%, rgba(230,22,96,0.12) 100%)' }}
        />
        {/* Localized scrim so the van's own livery/decals don't compete with the credit line + button */}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0) 38%, rgba(0,0,0,0.82) 48%, rgba(0,0,0,0.82) 92%, rgba(0,0,0,0) 100%)' }}
        />
      </div>

      {/* Top-left racing stripe (desktop) — wrapper 527px, piece A 381px, piece B 382px offset 143px */}
      <div className="hidden lg:block absolute top-0 left-0 pointer-events-none" style={{ zIndex: 5, width: '527px', height: '54px' }}>
        <div className="relative w-full h-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/hero-corner-tl-a.svg" alt="" className="absolute top-0 left-0" style={{ width: '381px' }} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/hero-corner-tl-b.svg" alt="" className="absolute top-0" style={{ left: '143px', width: '382px' }} />
        </div>
      </div>

      {/* Bottom-right racing stripe (desktop, mirrored) */}
      <div className="hidden lg:block absolute bottom-0 right-0 pointer-events-none" style={{ zIndex: 5, width: '527px', height: '54px', transform: 'scaleX(-1)' }}>
        <div className="relative w-full h-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/hero-corner-tl-a.svg" alt="" className="absolute bottom-0 left-0" style={{ width: '381px' }} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/hero-corner-tl-b.svg" alt="" className="absolute bottom-0" style={{ left: '143px', width: '382px' }} />
        </div>
      </div>

      {/* Top ribbon stripe (mobile) — wrapper 361px, piece A 261px, piece B 262px offset 98px */}
      <div className="lg:hidden absolute top-0 left-0 pointer-events-none" style={{ zIndex: 5, width: '92vw', maxWidth: '361px', height: '37px' }}>
        <div className="relative w-full h-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/hero-corner-mobile-a.svg" alt="" className="absolute top-0 left-0" style={{ width: '72%' }} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/hero-corner-mobile-b.svg" alt="" className="absolute top-0" style={{ left: '27.1%', width: '72.6%' }} />
        </div>
      </div>

      {/* Bottom ribbon stripe (mobile, mirrored) */}
      <div className="lg:hidden absolute bottom-14 left-0 pointer-events-none" style={{ zIndex: 5, width: '92vw', maxWidth: '361px', height: '37px', transform: 'rotate(180deg)' }}>
        <div className="relative w-full h-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/hero-corner-mobile-a.svg" alt="" className="absolute top-0 left-0" style={{ width: '72%' }} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/hero-corner-mobile-b.svg" alt="" className="absolute top-0" style={{ left: '27.1%', width: '72.6%' }} />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center px-4 max-w-5xl mx-auto w-full" style={{ marginTop: '-40px' }}>
        <p
          className="hero-fade text-white text-center mb-5 font-black text-[30px] lg:text-[32px]"
          style={{ fontFamily: 'var(--font-body)', letterSpacing: '1px', textShadow: '0px 2px 0px black', animationDelay: '0.05s', lineBreak: 'strict' }}
        >
          沖縄移動式ドリフトシミュレーター
        </p>

        <h1
          className="font-bold italic uppercase text-white text-center mb-8"
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2.75rem, 9vw, 100px)',
            lineHeight: 0.92,
            letterSpacing: '7.44px',
            textShadow: '0px 4px 0px black',
          }}
        >
          <span className="lg:block">
            {['MOBILE', 'DRIFT', 'SIM'].map((word, i) => (
              <span key={word}>
                <span className="hero-word" style={{ animationDelay: `${0.1 + i * 0.06}s` }}>{word}</span>
                {' '}
              </span>
            ))}
          </span>
          {['VAN', 'IN', 'OKINAWA'].map((word, i, arr) => (
            <span key={'b-' + word}>
              <span className="hero-word" style={{ animationDelay: `${0.28 + i * 0.06}s` }}>{word}</span>
              {i < arr.length - 1 ? ' ' : ''}
            </span>
          ))}
        </h1>

        <div className="hero-fade flex flex-col items-center gap-3 mt-2 mb-12" style={{ animationDelay: '0.45s' }}>
          <span
            className="text-white uppercase font-bold whitespace-nowrap text-[12px] lg:text-[13px]"
            style={{
              fontFamily: 'var(--font-body)',
              letterSpacing: '4px',
              WebkitTextStroke: '3px black',
              paintOrder: 'stroke fill',
            }}
          >
            Equipped with tech from
          </span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/hero-tech-logo.png" alt="Simagic" style={{ height: '20px', width: 'auto' }} />
        </div>

        <a
          href="#contact"
          className="hero-fade btn-pink btn-pink-pulse inline-flex"
          style={{ fontFamily: 'var(--font-body)', height: '60px', width: '260px', animationDelay: '0.6s' }}
        >
          BOOK A SESSION
          <img src="/icons/icon-arrow-white.svg" alt="" className="w-4 h-4 ml-2" />
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1" style={{ zIndex: 6 }}>
        <span className="text-white uppercase tracking-[3px]" style={{ fontFamily: 'var(--font-body)', fontSize: '10px' }}>SCROLL</span>
        <div className="text-white animate-bounce">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M7 10l5 5 5-5" />
          </svg>
        </div>
      </div>
    </section>
  )
}
