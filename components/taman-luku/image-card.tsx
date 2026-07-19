import Image from 'next/image'

export function ImageCard({ src, title, subtitle, className = '', priority = false }: { src: string; title?: string; subtitle?: string; className?: string; priority?: boolean }) {
  return (
    <article className={`image-card ${className}`}>
      <Image src={src} alt={title ?? 'Suasana Taman Luku'} fill sizes="(max-width: 768px) 100vw, 50vw" className="cover" priority={priority} />
      {(title || subtitle) && <div className="image-card__caption">{title && <h3>{title}</h3>}{subtitle && <p>{subtitle}</p>}</div>}
    </article>
  )
}
