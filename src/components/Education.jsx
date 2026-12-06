import { GraduationCap } from 'lucide-react'
import Section from './Section.jsx'
import { education } from '../data.js'

export default function Education() {
  return (
    <Section id="education" title="Education">
      <div className="grid gap-5 md:grid-cols-2">
        {education.map((item, index) => (
          <article key={item.title} className="rounded-2xl border border-line bg-panel p-6">
            <div className="flex items-start gap-4">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-violet/30 bg-violet/10">
                <GraduationCap className="text-violet-soft" size={22} aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-violet-soft">{index === 0 ? 'Undergraduate' : 'Higher Secondary'}</p>
                <h3 className="mt-2 text-lg font-bold">{item.title}</h3>
                <p className="mt-2 text-slate-300">{item.place}</p>
                <p className="mt-1 text-sm text-mute">{item.meta}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
