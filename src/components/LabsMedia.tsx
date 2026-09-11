import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'

type Props = { src: string; poster: string; preload?: 'none' | 'metadata'; className?: string; tone?: 'dark' | 'light'; hero?: boolean }

export default function LabsMedia({ src, poster, className = '', tone = 'dark', hero = false }: Props) {
  const mediaRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const reducedMotion = useReducedMotion()
  const [near, setNear] = useState(false)
  const [failed, setFailed] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const media = mediaRef.current
    if (!media || reducedMotion) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setNear(true)
    }, { rootMargin: '280px 0px' })
    observer.observe(media)
    return () => observer.disconnect()
  }, [reducedMotion])

  useEffect(() => {
    const video = videoRef.current
    const media = mediaRef.current
    if (!video || !media || reducedMotion || !near || failed) return
    let visible = false
    let disposed = false
    const sync = () => {
      if (visible && !document.hidden) {
        void video.play().then(() => { if (disposed || !visible || document.hidden) video.pause() }).catch(() => undefined)
      } else video.pause()
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() }, { rootMargin: '60px 0px' })
    observer.observe(media)
    document.addEventListener('visibilitychange', sync)
    video.addEventListener('canplay', sync)
    return () => { disposed = true; observer.disconnect(); document.removeEventListener('visibilitychange', sync); video.removeEventListener('canplay', sync); video.pause() }
  }, [near, reducedMotion, failed])

  return <div ref={mediaRef} className={hero ? 'rock-orbit' : `environment-media environment-media--${tone} labs-media ${className}`} aria-hidden="true">
    <img className={hero ? 'obsidian-rock obsidian-rock--fallback' : undefined} src={poster} alt="" width={1600} height={900} loading={hero ? 'eager' : 'lazy'} fetchPriority={hero ? 'high' : 'auto'} decoding="async" />
    {!reducedMotion && near && !failed && <video ref={videoRef} src={src} autoPlay muted loop playsInline poster={poster} preload="none"
      className={hero ? 'obsidian-rock obsidian-rock--video' : undefined}
      style={{ opacity: ready ? 1 : 0 }} onPlaying={() => setReady(true)} onError={() => setFailed(true)} tabIndex={-1} />}
    {hero && <div className="rock-warmth" />}
  </div>
}
