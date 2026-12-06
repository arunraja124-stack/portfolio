import { useState } from 'react'
import { ChevronLeft, ChevronRight, ExternalLink, Github } from 'lucide-react'

export default function ProjectCard({ p }) {
  const [imageIndex, setImageIndex] = useState(0)
  const base = 'group flex flex-col overflow-hidden rounded-2xl border border-line bg-panel transition duration-300 hover:-translate-y-1 hover:border-violet/60 hover:shadow-[0_20px_60px_-35px_rgba(139,124,246,.8)]'
  const cls = p.featured ? `${base} lg:col-span-2` : base

  const imageVisual = p.images?.length ? (
    <div className="project-screenshot relative overflow-hidden border-b border-line bg-[#eef1fa] p-3 sm:p-5">
      <img
        src={`${import.meta.env.BASE_URL}${p.images[imageIndex].src}`}
        alt={p.images[imageIndex].alt}
        loading="lazy"
        className="mx-auto max-h-[440px] w-full rounded-lg object-contain shadow-[0_18px_45px_-25px_rgba(25,31,62,.55)]"
      />
      {p.images.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => setImageIndex((imageIndex - 1 + p.images.length) % p.images.length)}
            className="carousel-button left-5"
            aria-label="Previous project screenshot"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => setImageIndex((imageIndex + 1) % p.images.length)}
            className="carousel-button right-5"
            aria-label="Next project screenshot"
          >
            <ChevronRight size={18} />
          </button>
          <div className="absolute bottom-7 left-1/2 flex -translate-x-1/2 gap-1.5" aria-label="Project screenshots">
            {p.images.map((image, index) => (
              <button
                key={image.src}
                type="button"
                onClick={() => setImageIndex(index)}
                className={`h-1.5 rounded-full transition-all ${index === imageIndex ? 'w-5 bg-violet' : 'w-1.5 bg-slate-400/60'}`}
                aria-label={`Show screenshot ${index + 1}`}
                aria-current={index === imageIndex ? 'true' : undefined}
              />
            ))}
          </div>
        </>
      )}
    </div>
  ) : p.featured ? (
    <div className={`project-visual project-visual-${p.visual || 'default'} flex min-h-56 items-center justify-center p-5 sm:min-h-64`}>
      <div className="project-window w-[88%] max-w-xl">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
        </div>
        {p.visual === 'hiresense' ? (
          <div className="grid grid-cols-[1fr_1.15fr] gap-3 p-4">
            <div className="rounded-lg border border-white/10 bg-black/20 p-3">
              <div className="mb-3 h-2 w-16 rounded bg-violet-soft/70" />
              <div className="space-y-2"><span className="block h-1.5 w-full rounded bg-white/15" /><span className="block h-1.5 w-4/5 rounded bg-white/10" /><span className="block h-1.5 w-2/3 rounded bg-white/10" /></div>
              <div className="mt-4 h-7 rounded bg-violet/50" />
            </div>
            <div className="rounded-lg border border-white/10 bg-black/20 p-3">
              <div className="mb-3 flex items-center justify-between"><div className="h-2 w-20 rounded bg-violet-soft/70" /><div className="h-5 w-8 rounded-full bg-emerald-400/40" /></div>
              {[88, 76, 64].map((width) => <div key={width} className="mb-2 h-2 rounded bg-white/10"><div className="h-full rounded bg-violet-soft/60" style={{ width: `${width}%` }} /></div>)}
            </div>
          </div>
        ) : p.visual === 'ledger' ? (
          <div className="grid grid-cols-[.65fr_1.35fr] gap-3 p-4">
            <div className="rounded-lg border border-white/10 bg-black/20 p-3"><div className="aspect-[3/4] rounded border border-dashed border-white/20 bg-white/[.03]" /></div>
            <div className="rounded-lg border border-white/10 bg-black/20 p-3">
              <div className="mb-3 h-2 w-24 rounded bg-violet-soft/70" />
              {[0, 1, 2, 3].map((row) => <div key={row} className="mb-2 grid grid-cols-3 gap-2"><span className="h-5 rounded bg-white/10" /><span className="h-5 rounded bg-white/10" /><span className="h-5 rounded bg-emerald-400/20" /></div>)}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  ) : null

  return (
    <article className={cls}>
      {imageVisual}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        {p.featured && <p className="mb-3 w-fit rounded-full border border-violet/30 bg-violet/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-violet-soft">Featured project</p>}
        <h3 className={p.featured ? 'text-2xl font-bold sm:text-3xl' : 'text-xl font-bold'}>{p.title}</h3>
        <p className="mt-1 text-sm font-medium text-violet-soft">{p.subtitle}</p>
        {p.description && <p className="mt-4 leading-7 text-slate-300">{p.description}</p>}
        <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-300">
          {p.points.map(pt => <li key={pt} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet" aria-hidden="true" />{pt}</li>)}
        </ul>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
          {p.stack.map(t => <li key={t} className="tag">{t}</li>)}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn-primary"><ExternalLink size={16} aria-hidden="true" />Live Demo</a>}
          <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            <Github size={16} aria-hidden="true" />View on GitHub
          </a>
        </div>
      </div>
    </article>
  )
}
