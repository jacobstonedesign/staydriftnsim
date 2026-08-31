const logos = [
  { src: '/images/sponsor-1-crop.png', alt: 'FBM - First Body Miyazato, Okinawa Professional Garage Shop' },
  { src: '/images/sponsor-2-crop.png', alt: 'Powered by I.D.R - Ichiban Dori Racing' },
  { src: '/images/sponsor-okidoki.png', alt: 'Okidoki Decals' },
  { src: '/images/sponsor-4-crop.png', alt: 'Okinawa Auto Spa' },
  { src: '/images/sponsor-5-crop.jpg', alt: 'Ishikawa Kaitai' },
]

export default function Sponsors() {
  return (
    <section className="relative py-20 px-6 lg:px-16 text-center" style={{ backgroundColor: '#262626' }}>
      <div className="fade-up mb-14">
        <h2
          className="section-title text-white mb-3 text-[48px] lg:text-[72px]"
          style={{ letterSpacing: '3.6px' }}
        >
          SPONSORS
        </h2>
        <p className="text-white" style={{ fontFamily: 'var(--font-body)', fontSize: '20px' }}>
          Thanks to all our sponsors for their continued support.
        </p>
      </div>

      <div className="fade-up flex flex-wrap items-center justify-center gap-x-8 gap-y-5 max-w-[1400px] mx-auto mb-14">
        {logos.map((logo, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={i}
            src={logo.src}
            alt={logo.alt}
            className={`w-auto object-contain ${logo.src.includes('okidoki') || logo.src.includes('sponsor-5') ? 'h-[55px]' : 'h-[90px]'}`}
          />
        ))}
      </div>

      <p className="fade-up text-white" style={{ fontFamily: 'var(--font-body)', fontSize: '18px' }}>
        Want to become a sponsor? Send us an email at{' '}
        <a href="mailto:staydriftnsim@gmail.com" className="underline hover:text-[#e61660] transition-colors">
          staydriftnsim@gmail.com
        </a>{' '}
        for more information
      </p>
    </section>
  )
}
