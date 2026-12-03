'use client'

import { useEffect, useRef, useState } from 'react'

type Props = {
  src: string
  poster: string
  label: string
  className?: string
}

// Muted looping clip that only plays while on screen.
// With "reduce motion" turned on, it stays paused and shows controls instead.
export function LoopVideo({ src, poster, label, className }: Props) {
  const ref = useRef<HTMLVideoElement>(null)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const video = ref.current
    if (!video) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(motion.matches)
    if (motion.matches) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      { threshold: 0.25 },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  return (
    <video
      ref={ref}
      className={className}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      controls={reduced}
      aria-label={label}
    >
      <source src={src} type="video/mp4" />
    </video>
  )
}
