'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Images, X } from 'lucide-react'

export function PrototypeGallery({ title, images }: { title: string; images: string[] }) {
  const single = images.length === 1
  const dialog = useRef<HTMLDialogElement>(null)
  const start = useRef<React.Touch | null>(null)
  const [index, setIndex] = useState<number | null>(null)

  function move(step: number) {
    setIndex(current => ((current ?? 0) + step + images.length) % images.length)
  }

  return (
    <>
      <button className={single ? 'preview-open' : 'gallery-open'} type="button" aria-haspopup="dialog"
        aria-label={single ? `Preview ${title}` : `View ${images.length} screenshots of ${title}`}
        onClick={() => { setIndex(0); dialog.current?.showModal() }}>
        <Images size={16} /> {single ? 'Preview' : `View ${images.length} screenshots`}
      </button>
      <dialog ref={dialog} className={single ? 'prototype-gallery single-preview' : 'prototype-gallery'} aria-label={title}
        onClose={() => setIndex(null)}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}
        onKeyDown={event => {
          if (event.key === 'ArrowLeft') move(-1)
          if (event.key === 'ArrowRight') move(1)
        }}>
        <div className="gallery-panel">
          <div className="gallery-header">
            <strong>{title}</strong>
            <button type="button" aria-label="Close gallery" onClick={() => dialog.current?.close()}><X /></button>
          </div>
          <div className="gallery-screen"
            onTouchStart={event => { start.current = event.touches.length === 1 ? event.touches[0] : null }}
            onTouchEnd={event => {
              if (!start.current) return
              const end = event.changedTouches[0]
              const dx = end.clientX - start.current.clientX
              const dy = end.clientY - start.current.clientY
              start.current = null
              if (Math.abs(dx) > Math.max(40, Math.abs(dy))) move(dx < 0 ? 1 : -1)
            }}>
            {index !== null && <Image src={images[index]} alt={`${title} screenshot ${index + 1}`} fill unoptimized loading="eager" />}
          </div>
          {!single && (
            <div className="gallery-controls">
              <button type="button" aria-label="Previous screenshot" onClick={() => move(-1)}><ChevronLeft /></button>
              <span aria-live="polite" aria-atomic="true">{index !== null && `${index + 1} of ${images.length}`}</span>
              <button type="button" aria-label="Next screenshot" onClick={() => move(1)}><ChevronRight /></button>
            </div>
          )}
        </div>
      </dialog>
    </>
  )
}
