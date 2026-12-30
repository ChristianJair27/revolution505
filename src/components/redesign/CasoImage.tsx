/** Captura de un caso en WebP (480, 720 y 960 px), generadas a partir de /assets/casos/<slug>.jpg. */
interface Props {
  slug: string
  alt: string
  sizes: string
  /** Solo para la imagen principal del hero: carga inmediata y con prioridad. */
  priority?: boolean
  className?: string
}

/** Súbela al reemplazar capturas: el navegador las guarda 7 días con el mismo nombre. */
const VERSION = '?v=2'

export default function CasoImage({ slug, alt, sizes, priority, className = '' }: Props) {
  const base = `/assets/casos/${slug}`
  return (
    <img
      src={`${base}-960.webp${VERSION}`}
      srcSet={`${base}-480.webp${VERSION} 480w, ${base}-720.webp${VERSION} 720w, ${base}-960.webp${VERSION} 960w`}
      sizes={sizes}
      width={960}
      height={600}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      className={`block aspect-[16/10] w-full object-cover object-top ${className}`}
    />
  )
}
