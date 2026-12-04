// DOM order matches the mobile (single-column) reading order.
// orderClass repositions items back into the desktop 2x2 grid reading order.
const items = [
  {
    title: 'Simagic Alpha EVO',
    subtitle: '9Nm Direct Drive Wheelbase',
    image: '/images/setup-wheelbase.png',
    description: 'Professional-grade force feedback that reacts in real time to every surface, kerb, and loss of grip. The same technology used by sim racers competing at the highest level.',
    orderClass: 'sm:order-1',
  },
  {
    title: 'Simagic P700',
    subtitle: 'Pedals with Load Cell Brake',
    image: '/images/setup-pedals.png',
    description: 'Pressure-sensitive braking, not position-sensitive. Braking actually feels like braking. Your foot learns what grip feels like before you ever hit a real track.',
    orderClass: 'sm:order-2',
  },
  {
    title: 'Next Level Racing HF8 Pro',
    subtitle: 'Haptic Feedback Pad',
    image: '/images/setup-haptic-pad.png',
    description: "Eight haptic motors embedded in the seat pad translate every curb, traction loss and gear change directly into your body. You don't just see and hear the car &mdash; you feel it.",
    orderClass: 'sm:order-4',
  },
  {
    title: 'Moza HGP + Hydro',
    subtitle: '6 Speed Shifter and Hydraulic Handbrake',
    image: '/images/handbrake-shifter.png',
    description: 'A proper H-pattern mechanical gearbox and hydraulic handbrake &mdash; the two controls that define drift driving. Shift through gears and use the e-brake like a real car.',
    orderClass: 'sm:order-3',
  },
]

export default function TheSetup() {
  return (
    <section id="the-setup" className="grid-paper-thesetup relative py-24 px-6 lg:px-16">
      <div className="max-w-[1312px] mx-auto">
        <div className="fade-up text-center mb-16">
          <p
            className="font-bold mb-4 text-[18px]"
            style={{ fontFamily: 'var(--font-body)', color: '#e61660' }}
          >
            HARDWARE
          </p>
          <h2
            className="section-title text-black text-[48px] leading-[52px] lg:text-[72px] lg:leading-[72px]"
            style={{ letterSpacing: '3.6px' }}
          >
            THE SETUP
          </h2>
        </div>

        <div className="grid gap-y-9 sm:grid-cols-2 sm:gap-x-16 sm:gap-y-[30px] sm:max-w-[960px] sm:mx-auto">
          {items.map((item, i) => (
            <div key={item.title} className={`fade-up flex flex-col items-center text-center ${item.orderClass}`} style={{ transitionDelay: `${i * 0.08}s` }}>
              <div className="relative w-full h-[280px] mb-6 flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.image} alt={item.title} className="max-h-full max-w-full object-contain" />
              </div>
              <h3
                className="section-title text-black mb-3 text-[32px] leading-[34px] lg:text-[40px] lg:leading-[38px] tracking-[2.23px] lg:tracking-[3.6px]"
              >
                {item.title}
                <br />
                <span className="text-[21px] lg:text-[30px]">{item.subtitle}</span>
              </h3>
              <p
                className="text-black/70 text-[18px] leading-6 lg:leading-[27px]"
                style={{ fontFamily: 'var(--font-body)', maxWidth: '380px' }}
                dangerouslySetInnerHTML={{ __html: item.description }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
