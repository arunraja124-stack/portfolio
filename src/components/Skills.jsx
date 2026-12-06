import Section from './Section.jsx'
import { skills } from '../data.js'

export default function Skills() {
  return (
    <Section id="skills" title="Technical skills">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map(s => (
          <div key={s.group} className="rounded-2xl border border-line bg-panel p-5 transition hover:border-violet/40">
            <h3 className="text-base font-semibold text-violet-soft">{s.group}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {s.items.map(i => <li key={i} className="tag">{i}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
