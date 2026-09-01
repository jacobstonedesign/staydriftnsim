export default function CtaBanner() {
  return (
    <section className="grid-paper-drift-anywhere relative py-24 px-6 lg:px-16 text-center">
      <div className="absolute inset-0 bg-black/30" />
      <div className="relative fade-up">
        <h2
          className="section-title text-white mb-6 text-[48px] lg:text-[72px]"
          style={{ letterSpacing: '3.6px', lineHeight: 1.05 }}
        >
          MADE BY DRIFTERS.
          <br />
          FOR DRIFTERS.
        </h2>
        <p className="text-white mb-10 max-w-[80%] mx-auto lg:max-w-none" style={{ fontFamily: 'var(--font-body)', fontSize: '20px' }}>
          Book your private session or event today.
        </p>
        <a href="#contact" className="btn-pink inline-flex" style={{ fontFamily: 'var(--font-body)', height: '60px', width: '283px' }}>
          BOOK NOW
          <img src="/icons/icon-arrow-white2.svg" alt="" className="w-4 h-4 ml-2" />
        </a>
      </div>
    </section>
  )
}
