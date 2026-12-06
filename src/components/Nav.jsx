import { useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import { navLinks, profile } from '../data.js'

export default function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/85 backdrop-blur">
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="font-display text-lg font-bold tracking-[.08em] text-white">ARUNRAJA</a>
        <ul className="hidden items-center gap-5 lg:flex">
          {navLinks.map(([label, href]) => (
            <li key={href}><a href={href} className="text-sm text-mute transition-colors hover:text-white">{label}</a></li>
          ))}
        </ul>
        <a href={`${import.meta.env.BASE_URL}${profile.resume}`} download={profile.resumeName} className="hidden rounded-md bg-violet px-3.5 py-2 text-sm font-semibold text-ink transition hover:bg-violet-soft lg:inline-flex lg:items-center lg:gap-2">
          <Download size={15} aria-hidden="true" />Resume
        </a>
        <button
          type="button"
          className="rounded-md p-2 text-slate-200 hover:bg-panel lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(o => !o)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      {open && (
        <ul id="mobile-menu" className="border-t border-line bg-ink px-5 pb-4 lg:hidden">
          {navLinks.map(([label, href]) => (
            <li key={href}>
              <a href={href} onClick={() => setOpen(false)} className="block py-3 text-slate-200">{label}</a>
            </li>
          ))}
          <li>
            <a href={`${import.meta.env.BASE_URL}${profile.resume}`} download={profile.resumeName} onClick={() => setOpen(false)} className="mt-2 flex items-center justify-center gap-2 rounded-md bg-violet px-4 py-3 font-semibold text-ink">
              <Download size={16} aria-hidden="true" />Download Resume
            </a>
          </li>
        </ul>
      )}
    </header>
  )
}
