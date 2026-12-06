import { Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data.js'

export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 text-center sm:px-8 md:flex-row md:text-left">
        <div>
          <p className="font-display text-lg font-bold tracking-wider text-white">ARUNRAJA N</p>
          <p className="mt-1 text-sm text-mute">Python Developer | AI & Data Science</p>
        </div>
        <div className="flex items-center gap-4">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-mute hover:text-white"><Github size={19} /></a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-mute hover:text-white"><Linkedin size={19} /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="text-mute hover:text-white"><Mail size={19} /></a>
        </div>
        <p className="text-sm text-mute">© {new Date().getFullYear()} · Designed and developed with passion.</p>
      </div>
    </footer>
  )
}
