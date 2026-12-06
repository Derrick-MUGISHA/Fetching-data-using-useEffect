import { useEffect, useRef, useState } from "react"

// src/hooks/useInView.js
export function useInView(options) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), options)
    observer.observe(el)
    return () => observer.disconnect()
  }, [options?.rootMargin])

  return [ref, inView]
}


