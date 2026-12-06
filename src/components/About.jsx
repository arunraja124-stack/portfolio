import { GraduationCap, Award, MapPin } from 'lucide-react'
import Section from './Section.jsx'

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="grid items-start gap-10 md:grid-cols-[1.35fr_.65fr]">
        <div className="space-y-5 text-lg leading-8 text-slate-300">
          <p>I'm an Artificial Intelligence and Data Science undergraduate passionate about building real-world software applications and AI-powered solutions.</p>
          <p>My development experience includes Python, Flask, FastAPI, React.js, SQL databases and Generative AI integrations.</p>
          <p>I enjoy turning ideas into functional applications, exploring new technologies and continuously improving my development skills.</p>
          <p>I'm currently looking for opportunities to contribute as a Python Developer, Backend Developer or AI Developer.</p>
        </div>
        <div className="grid gap-3 rounded-2xl border border-line bg-panel p-5">
          <div className="flex gap-3"><GraduationCap className="mt-1 shrink-0 text-violet-soft" size={20} /><div><p className="text-sm text-mute">Degree</p><p className="font-medium text-white">B.Tech in AI & Data Science</p></div></div>
          <div className="flex gap-3"><GraduationCap className="mt-1 shrink-0 text-violet-soft" size={20} /><div><p className="text-sm text-mute">College</p><p className="font-medium text-white">Ramco Institute of Technology</p></div></div>
          <div className="flex gap-3"><Award className="mt-1 shrink-0 text-violet-soft" size={20} /><div><p className="text-sm text-mute">CGPA</p><p className="font-medium text-white">7.30</p></div></div>
          <div className="flex gap-3"><MapPin className="mt-1 shrink-0 text-violet-soft" size={20} /><div><p className="text-sm text-mute">Location</p><p className="font-medium text-white">Tamil Nadu, India</p></div></div>
        </div>
      </div>
    </Section>
  )
}
