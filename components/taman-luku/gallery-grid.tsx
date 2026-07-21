'use client'

import { useState } from 'react'
import { ImageCard } from './image-card'
import { galleryItems } from '@/lib/taman-luku-data'

const categories = ['Semua', 'Suasana', 'Hidangan', 'Acara', 'Interior']

export function GalleryGrid() {
  const [category, setCategory] = useState('Semua')
  const [expanded, setExpanded] = useState(false)
  const filtered = galleryItems.filter((item) => category === 'Semua' || item.category === category)
  const visible = expanded ? filtered : filtered.slice(0, 6)

  return <><div className="filter-row" role="group" aria-label="Filter galeri">{categories.map((item) => <button key={item} type="button" className={category === item ? 'filter-pill active' : 'filter-pill'} onClick={() => { setCategory(item); setExpanded(false) }}>{item}</button>)}</div><div className="gallery-grid">{visible.map((item) => <ImageCard key={item.title} src={item.image.src} title={item.title} subtitle={item.subtitle} className={item.className ?? ''} />)}</div>{filtered.length > 6 && <div className="center-action"><button className="btn" type="button" onClick={() => setExpanded(!expanded)}>{expanded ? 'Tampilkan lebih sedikit' : 'Muat lebih banyak'}</button></div>}</>
}
