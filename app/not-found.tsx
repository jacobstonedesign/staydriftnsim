import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="pt-[100px]">
      <section className="grid-paper-drift-anywhere relative overflow-hidden flex flex-col items-center justify-center text-center px-6 py-32 min-h-[70vh]">
        <p
          className="font-bold mb-4 text-[18px]"
          style={{ fontFamily: 'var(--font-body)', color: '#e61660' }}
        >
          404
        </p>
        <h1
          className="section-title text-white mb-6 text-[48px] leading-[52px] lg:text-[72px] lg:leading-[72px]"
          style={{ letterSpacing: '3.6px' }}
        >
          OFF THE TRACK
        </h1>
        <p
          className="text-white/80 mb-10 max-w-[480px] text-[16px] lg:text-[18px]"
          style={{ fontFamily: 'var(--font-body)', lineHeight: 1.6 }}
        >
          Looks like this page spun out. The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <Link href="/" className="btn-pink" style={{ fontFamily: 'var(--font-body)', height: '54px', paddingLeft: '32px', paddingRight: '32px' }}>
          BACK TO THE HOME PAGE
        </Link>
      </section>
    </main>
  )
}
