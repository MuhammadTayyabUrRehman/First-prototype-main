import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

type LabsMediaProps = {
  src: string
  poster: string
  preload?: 'none' | 'metadata'
  className?: string
  tone?: 'dark' | 'light'
}

export default function LabsMedia({ src, poster, preload = 'none', className = '', tone = 'dark' }: LabsMediaProps) {
  const mediaRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const reducedMotion = useReducedMotion()
  const [isNearViewport, setIsNearViewport] = useState(false)
  const [videoFailed, setVideoFailed] = useState(false)

  useEffect(() => {
    const media = mediaRef.current
    if (!media || reducedMotion) return

    const observer = new IntersectionObserver(([entry]) => {
      setIsNearViewport((current) => current || entry.isIntersecting)
      const video = videoRef.current
      if (!video) return
      if (entry.isIntersecting) void video.play().catch(() => undefined)
      else video.pause()
    }, { rootMargin: '320px 0px' })

    observer.observe(media)
    return () => observer.disconnect()
  }, [reducedMotion])

  return <div className={`environment-media environment-media--${tone} labs-media ${className}`.trim()} ref={mediaRef} aria-hidden="true">
    <img src={poster} alt="" />
    {!reducedMotion && !videoFailed && <video
      ref={videoRef}
      autoPlay
      muted
      loop
      playsInline
      poster={poster}
      preload={preload}
      onError={() => setVideoFailed(true)}
    >
      {isNearViewport && <source src={src} type="video/mp4" onError={() => setVideoFailed(true)} />}
    </video>}
  </div>
}
