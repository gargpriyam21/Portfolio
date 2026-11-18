import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

// A small round button in the bottom corner, shown once you are a screen or
// more down the page, that takes you back to the top.
export default function BackToTop() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
    document.getElementById('home')?.focus?.({ preventScroll: true })
  }

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      className={`fixed bottom-5 right-5 z-30 inline-flex size-12 items-center justify-center rounded-full border border-line-strong bg-panel text-paper card-shadow transition-[opacity,transform,color,border-color] duration-200 hover:border-accent hover:text-accent-ink sm:bottom-7 sm:right-7 ${
        show ? 'opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <ArrowUp aria-hidden="true" className="size-5" />
    </button>
  )
}
