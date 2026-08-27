export default function ExclusiveMap() {
  return (
    <section className="relative bg-black overflow-hidden">
      {/* Desktop */}
      <div className="hidden lg:flex items-center max-w-[1569px] mx-auto h-[476px]">
        <div className="relative z-10 flex-shrink-0 px-16" style={{ width: '614px' }}>
          <h2
            className="section-title text-white mb-6 text-[52px] leading-[55px]"
            style={{ letterSpacing: '3.6px' }}
          >
            EXCLUSIVE OKINAWA MULTIFIELD TRACK REPLICA FOR ASSETTO CORSA
          </h2>
          <p className="text-white text-[20px] leading-7" style={{ fontFamily: 'var(--font-body)', maxWidth: '399px' }}>
            Our custom Multifield map allows you to drive on our sim at Okinawa City&apos;s local drift track. No one else has this map!
          </p>
        </div>
        <div className="relative flex-1 h-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/exclusive-map-photo.jpg"
            alt="Exclusive Okinawa Multifield track replica in Assetto Corsa"
            className="absolute w-full object-cover"
            style={{ top: '-35px', height: '537px', objectPosition: 'left center' }}
          />
        </div>
      </div>

      {/* Mobile */}
      <div className="lg:hidden pt-16 pb-0">
        <div className="px-6 mb-8">
          <h2
            className="section-title text-white mb-6 text-[36px] leading-[38px]"
            style={{ letterSpacing: '3.6px' }}
          >
            EXCLUSIVE OKINAWA MULTIFIELD TRACK REPLICA FOR ASSETTO CORSA
          </h2>
          <p className="text-white text-[18px] leading-7" style={{ fontFamily: 'var(--font-body)' }}>
            Our custom Multifield map allows you to drive on our sim at Okinawa City&apos;s local drift track. No one else has this map!
          </p>
        </div>
        <div className="relative w-full aspect-[335/503]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/exclusive-map-photo.jpg"
            alt="Exclusive Okinawa Multifield track replica in Assetto Corsa"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ objectPosition: 'left center' }}
          />
        </div>
      </div>
    </section>
  )
}
