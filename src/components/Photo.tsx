const files = import.meta.glob<string>('../images/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  query: '?url',
  import: 'default',
})

const photos = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop()!.replace(/\.\w+$/, ''), url]),
)

type Props = { name: string; label: string; alt: string; className?: string; dark?: boolean; eager?: boolean }

/** Shows src/images/<name>.* when it exists, and a quiet placeholder until then. */
export function Photo({ name, label, alt, className = '', dark = false, eager = false }: Props) {
  const src = photos[name]
  if (src) {
    return <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} className={`block object-cover ${className}`} />
  }
  return (
    <div
      role="img"
      aria-label={`Placeholder for photo: ${alt}`}
      className={`grid place-items-center text-center ${dark ? 'bg-bottle text-baby' : 'bg-baby text-bottle'} ${className}`}
    >
      <div className="px-4 text-sm leading-snug">
        <svg viewBox="0 0 24 24" className="mx-auto mb-3 size-7" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="4.5" width="18" height="15" rx="3" />
          <circle cx="8.5" cy="9.75" r="1.6" />
          <path d="m3.5 17 4.8-4.2 3.2 2.7 4-4.5 5 5.2" />
        </svg>
        <p className="font-medium">{label}</p>
        {import.meta.env.DEV && <p className="mt-0.5 opacity-75">{name}.jpg</p>}
      </div>
    </div>
  )
}
