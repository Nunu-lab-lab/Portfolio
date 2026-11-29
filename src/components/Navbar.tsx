import { useEffect, useState } from 'react'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  // pill state on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // lock page scroll while the menu is open + close on Escape
  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  // close automatically if the screen grows to desktop size
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const onChange = () => mq.matches && setOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 md:px-8">
        <nav
          className={`pointer-events-auto relative isolate flex w-full items-center justify-between
            transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none
            ${
              scrolled
                ? 'mt-3 max-w-[760px] rounded-full px-5 py-2.5'
                : 'mt-0 max-w-[1280px] rounded-none px-0 py-5'
            }`}
        >
          {/* Glass layer: only its opacity animates */}
          <span
            aria-hidden
            className={`absolute inset-0 -z-10 rounded-full border border-white/10 bg-[#14111A]/70
              shadow-[0_8px_32px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.06)]
              backdrop-blur-xl backdrop-saturate-150
              transition-opacity duration-500 motion-reduce:transition-none
              ${scrolled && !open ? 'opacity-100' : 'opacity-0'}`}
          />

          <a
            href="#home"
            onClick={() => setOpen(false)}
            className="font-semibold tracking-tight text-fg"
          >
            NOUR MEKKY.
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em]
                  text-fg-muted transition-colors hover:bg-signal/10 hover:text-fg"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop status */}
          <span className="hidden items-center gap-2 font-mono text-[11px] uppercase tracking-[0.06em] text-fg-muted md:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-signal" />
            Available for opportunities
          </span>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="h-9 rounded-full border border-line-strong px-4 font-mono text-[11px] uppercase
              tracking-[0.06em] text-fg transition-colors hover:border-signal md:hidden"
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </nav>
      </header>

      {/* Mobile overlay */}
      <div
        id="mobile-menu"
        aria-hidden={!open}
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-base/95 px-4 pb-8 pt-28
          backdrop-blur-xl transition-opacity duration-300 motion-reduce:transition-none md:hidden
          ${open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'}`}
      >
        <ul>
          {links.map((link, i) => (
            <li
              key={link.href}
              className={`border-b border-line transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
                motion-reduce:transition-none
                ${open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
              style={{ transitionDelay: open ? `${100 + i * 60}ms` : '0ms' }}
            >
              <a
                href={link.href}
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 py-5"
              >
                <span className="font-mono text-[11px] tracking-[0.06em] text-fg-dim">
                  0{i + 1}
                </span>
                <span className="font-display text-5xl font-semibold tracking-[-0.04em] text-fg">
                  {link.label}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <a
          href="/Nour_Mahmoud_Mekky_CV.pdf"
          download
          tabIndex={open ? 0 : -1}
          className="inline-flex h-11 w-full items-center justify-center bg-signal font-mono text-[11px]
            uppercase tracking-[0.06em] text-base"
        >
          Download CV
        </a>
      </div>
    </>
  )
}

export default Navbar