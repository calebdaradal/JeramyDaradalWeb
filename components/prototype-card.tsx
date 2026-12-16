import { ArrowUpRight, Layers3 } from 'lucide-react'

type Prototype = {
  slug: string
  title: string
  description: string
  category: string
  year: string
  tags: string[]
  link?: string
}

export function PrototypeCard({ prototype }: { prototype: Prototype }) {
  return (
    <article className="prototype-card">
      <div className="prototype-card-top"><span className="prototype-icon"><Layers3 size={19} /></span><span className="prototype-year">{prototype.year}</span></div>
      <span className="prototype-category">{prototype.category}</span>
      <h3>{prototype.title}</h3>
      <p>{prototype.description}</p>
      <div className="prototype-bottom"><div className="tech-list">{prototype.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>{prototype.link && <a href={prototype.link} target="_blank" rel="noreferrer" aria-label={`Open ${prototype.title}`}><ArrowUpRight size={16} /></a>}</div>
    </article>
  )
}
