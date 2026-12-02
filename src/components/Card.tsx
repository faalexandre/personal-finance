import type { ReactNode } from 'react'

export interface CardImage {
  src: string
  alt: string
  caption: string
}

export interface CardProps {
  title: string
  description?: string
  image?: CardImage
  children?: ReactNode
}

export function Card({ title, description, image, children }: CardProps) {
  return (
    <article className="card bg-base-100 shadow-xl">
      {image && (
        <figure>
          <img
            src={image.src}
            alt={image.alt}
            className="max-h-48 w-full object-cover"
          />
          <figcaption className="p-2 text-sm">{image.caption}</figcaption>
        </figure>
      )}
      <div className="card-body">
        <h2 className="card-title">{title}</h2>
        {description && <p>{description}</p>}
        {children}
      </div>
    </article>
  )
}
