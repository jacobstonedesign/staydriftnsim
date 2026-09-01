const bullets = [
  'Understanding weight transfer and car control',
  'Throttle and brake technique',
  'Reading understeer and oversteer',
  'Corner entry and exit lines',
  'Building consistency for real-world application',
]

export default function Coaching() {
  return (
    <section id="coaching" className="grid-paper-drift-anywhere relative overflow-hidden">
      <div className="flex flex-col lg:flex-row-reverse lg:items-stretch">
        <div className="fade-up text-center lg:text-left py-24 px-6 lg:pr-16 lg:pl-12 lg:w-[58%] flex flex-col justify-center min-w-0">
          <p
            className="font-bold mb-4 text-center lg:text-left text-[18px] max-w-[80%] mx-auto lg:max-w-none lg:mx-0"
            style={{ fontFamily: 'var(--font-body)', color: '#e61660' }}
          >
            LEARN TO DRIFT, OR IMPROVE YOUR SKILLS
          </p>
          <h2
            className="section-title text-white mb-6 text-center lg:text-left text-[48px] leading-[52px] lg:text-[72px] lg:leading-[72px]"
            style={{ letterSpacing: '3.6px' }}
          >
            COACHING
          </h2>
          <div className="flex flex-col gap-4 text-left text-white/90 text-[16px] leading-7 lg:leading-[30px] lg:text-[18px]" style={{ fontFamily: 'var(--font-body)' }}>
            <p>
              Every session comes with guidance included &mdash; no extra cost, no separate booking. Whether you&apos;ve never drifted before or you&apos;re already driving IRL and want to sharpen your technique, we&apos;ll work with you through the session.
            </p>
            <p>What we can help with:</p>
            <ul className="list-disc pl-7 lg:pl-9 flex flex-col gap-1">
              {bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <p>The sim is a genuine training tool. What you learn here transfers directly to the track.</p>
          </div>
        </div>

        <div className="fade-up relative w-full lg:w-[42%] min-w-0 aspect-[397/468] lg:aspect-auto" style={{ transitionDelay: '0.1s' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/coaching-photo.jpg"
            alt="Coaching on the sim rig"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ objectPosition: '88% 40%' }}
          />
        </div>
      </div>
    </section>
  )
}
