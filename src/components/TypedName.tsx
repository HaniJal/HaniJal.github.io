import { useEffect, useState } from 'react'

// The full name stays in the page for search engines and screen readers.
export function TypedName({ name }: { name: string }) {
  const [count, setCount] = useState(name.length)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let shown = 0
    setCount(0)
    const timer = setInterval(() => {
      shown += 1
      setCount(shown)
      if (shown >= name.length) clearInterval(timer)
    }, 110)
    return () => clearInterval(timer)
  }, [name])

  return (
    <h1 aria-label={name}>
      <span aria-hidden="true">
        {name.slice(0, count)}
        <span className="caret" />
        <span className="untyped">{name.slice(count)}</span>
      </span>
    </h1>
  )
}
