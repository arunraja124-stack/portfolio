import { useEffect, useRef } from 'react'

export default function Section({ id, title, intro, children }) {
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        section.classList.add('section-visible')
        observer.disconnect()
      }
    }, { threshold: 0.12 })
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id={id} className="section section-reveal" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="text-3xl font-bold sm:text-4xl">{title}</h2>
      {intro && <p className="mt-3 max-w-2xl text-mute">{intro}</p>}
      <div className="mt-10">{children}</div>
    </section>
  )
}
