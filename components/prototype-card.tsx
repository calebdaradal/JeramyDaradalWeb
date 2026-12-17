import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import { PrototypeGallery } from './prototype-gallery'

type Prototype = {
  slug: string
  title: string
  description: string
  category: string
  screenshot?: string
  gallery?: string[]
  logo?: string
  link?: string
}

export function PrototypeCard({ prototype }: { prototype: Prototype }) {
  const { title, description, category, screenshot, logo, link, gallery } = prototype
  return (
    <article className="prototype-card">
      {gallery?.length ? (
        <div className="prototype-preview gallery-preview">
          {gallery.slice(0, 3).map(src => <Image key={src} src={src} alt="" width={160} height={340} />)}
        </div>
      ) : screenshot && (
        <div className="prototype-preview">
          <Image src={screenshot} alt={`${title} preview`} fill sizes="(max-width: 639px) 100vw, (max-width: 959px) 50vw, 33vw" />
        </div>
      )}
      <div className="prototype-card-top">
        {logo && <Image className="prototype-logo" src={logo} alt="" width={42} height={42} />}
        <div>
          <span className="prototype-category">{category}</span>
          <h3>{link ? (
            <a href={link} target="_blank" rel="noreferrer">
              {title}<ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ) : title}</h3>
        </div>
      </div>
      <p>{description}</p>
      {!!gallery?.length && <PrototypeGallery title={title} images={gallery} />}
    </article>
  )
}
