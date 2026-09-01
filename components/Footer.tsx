export default function Footer() {
  return (
    <footer className="bg-white text-black">
      <div className="h-[3px] bg-[#e61660]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="pt-10 pb-8 flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/footer-logo-mark.svg" alt="StayDriftn Sim" style={{ height: '90px', width: 'auto' }} />

          <div className="flex flex-col lg:flex-row items-center gap-8">
            <div className="flex flex-col items-center gap-2">
              <p style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '12px', letterSpacing: '2.5px', color: '#000' }}>
                EQUIPPED WITH TECH FROM
              </p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/footer-tech-logo.png" alt="Simagic" style={{ height: '38px', width: 'auto' }} />
            </div>

            <div className="w-16 h-px lg:w-px lg:h-[60px] bg-black/20" />

            <a
              href="https://instagram.com/staydriftn_sim"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 hover:opacity-70 transition-opacity"
            >
              <img src="/icons/icon-instagram-footer.svg" alt="Instagram" width={40} height={40} />
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '32px', letterSpacing: '0.5px', color: '#000' }}>
                @STAYDRIFTN_SIM
              </p>
            </a>

            <div className="w-16 h-px lg:w-px lg:h-[60px] bg-black/20" />

            <div className="flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/footer-partner.png" alt="StayDriftn Rentals" style={{ height: '50px', width: 'auto' }} className="object-contain" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/footer-smaller.png" alt="Igirisu Drift" style={{ height: '100px', width: 'auto' }} className="object-contain" />
              <div className="flex-shrink-0" style={{ transform: 'rotate(3.34deg)' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/footer-sticker.png" alt="StayDriftn Sim" style={{ height: '50px', width: 'auto' }} />
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-black/20 py-5 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-8">
          <p className="text-center" style={{ fontFamily: 'var(--font-body)', fontSize: '18px', fontWeight: 700, color: '#000' }}>
            © STAYDRIFTN SIM 2026 all rights reserved
          </p>
          <div className="flex gap-6" style={{ fontFamily: 'var(--font-body)', fontSize: '18px', fontWeight: 500, color: '#000' }}>
            <a href="#" className="hover:opacity-70 transition-opacity">Terms</a>
            <a href="#" className="hover:opacity-70 transition-opacity">Privacy policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
