export default function DriftAnywhere() {
  return (
    <section id="the-experience" className="grid-paper-drift-anywhere relative overflow-hidden">
      <div className="flex flex-col lg:flex-row lg:items-stretch">
        <div className="fade-up text-center lg:text-left py-24 px-6 lg:pl-16 lg:pr-12 lg:w-[58%] flex flex-col justify-center min-w-0">
          <p
            className="font-bold mb-4 text-[18px]"
            style={{ fontFamily: 'var(--font-body)', color: '#e61660' }}
          >
            WHAT IS IT?
          </p>
          <h2
            className="section-title text-white mb-6 text-[48px] leading-[52px] lg:text-[72px] lg:leading-[72px]"
            style={{ letterSpacing: '3.6px' }}
          >
            DRIFT. ANYWHERE.
          </h2>
          <div className="flex flex-col gap-4 text-left text-white/90 text-[16px] leading-6 lg:text-[18px] lg:leading-[30px]" style={{ fontFamily: 'var(--font-body)' }}>
            <p>
              Strap into a professional sim rig inside our fully kitted Kei Van. Feel real direct drive force feedback through your hands, load cell braking underfoot, and an exclusive, custom-built Okinawa replica track on an ultra-wide screen. This is more than a game &mdash; it&apos;s as close to the real thing as you can get.
            </p>
            <p>
              Sessions are open to everyone. No licence, no experience, no problem. Whether you&apos;ve never touched a steering wheel or you&apos;re already sliding cars IRL, the sim will push you further. There&apos;s a reason all the pros have sims for practice.
            </p>
          </div>
        </div>

        <div className="fade-up relative w-full lg:w-[42%] min-w-0 aspect-[745/887] lg:aspect-auto" style={{ transitionDelay: '0.1s' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/drift-anywhere-photo.jpg"
            alt="Drifting on the sim rig"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  )
}
