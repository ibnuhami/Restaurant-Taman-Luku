import Image from 'next/image'

export function ImageCard({ src, title, subtitle, className = '', priority = false }: { src: string; title?: string; subtitle?: string; className?: string; priority?: boolean }) {
  const blurDataURL = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMmEyYTJhIi8+PC9zdmc+';
  return (
    <article className={`image-card ${className}`}>
      <Image placeholder="blur" blurDataURL={blurDataURL} src={src} alt={title ?? 'Suasana Taman Luku'} fill sizes="(max-width: 768px) 100vw, 50vw" className="cover fade-in-image" priority={priority} />
      {(title || subtitle) && <div className="image-card__caption">{title && <h3>{title}</h3>}{subtitle && <p>{subtitle}</p>}</div>}
    </article>
  )
}