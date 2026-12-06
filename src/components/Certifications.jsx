import { Award } from 'lucide-react'
import Section from './Section.jsx'
import { certifications } from '../data.js'

export default function Certifications() {
  return (
    <Section id="certifications" title="Certifications">
      <div className="grid gap-4 sm:grid-cols-2">
        {certifications.map((certificate) => (
          <article key={certificate} className="flex items-start gap-4 rounded-xl border border-line bg-panel p-5 transition hover:border-violet/50">
            <Award className="mt-0.5 shrink-0 text-violet-soft" size={20} aria-hidden="true" />
            <p className="font-medium leading-7 text-slate-200">{certificate}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}
