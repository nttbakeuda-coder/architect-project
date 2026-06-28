import { useEffect, useRef, useState } from 'react'

type Props = {
  frameCount: number
  framePath: (i: number) => string
  children?: React.ReactNode
  className?: string
  /** Scroll distance in viewport heights the sequence spans. Default 2 = pinned for 2x viewport height. */
  scrollLength?: number
}

export default function ScrollFrameSequence({
  frameCount,
  framePath,
  children,
  className = '',
  scrollLength = 2,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const imagesRef = useRef<HTMLImageElement[]>([])
  const currentFrameRef = useRef(0)
  const tickingRef = useRef(false)
  const [progress, setProgress] = useState(0)
  const [loaded, setLoaded] = useState(0)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const images: HTMLImageElement[] = []
    let loadedCount = 0
    let cancelled = false

    for (let i = 0; i < frameCount; i++) {
      const img = new Image()
      img.onload = () => {
        if (cancelled) return
        loadedCount++
        setLoaded(loadedCount)
        if (loadedCount === frameCount) {
          setReady(true)
          drawFrame(0)
        }
      }
      img.onerror = () => {
        if (cancelled) return
        loadedCount++
        setLoaded(loadedCount)
      }
      img.src = framePath(i)
      images.push(img)
    }
    imagesRef.current = images

    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [frameCount])

  function drawFrame(idx: number) {
    const canvas = canvasRef.current
    const img = imagesRef.current[idx]
    if (!canvas || !img || !img.complete) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.scale(dpr, dpr)
    }

    const iw = img.naturalWidth
    const ih = img.naturalHeight
    const scale = Math.max(w / iw, h / ih)
    const drawW = iw * scale
    const drawH = ih * scale
    const dx = (w - drawW) / 2
    const dy = (h - drawH) / 2

    ctx.clearRect(0, 0, w, h)
    ctx.drawImage(img, dx, dy, drawW, drawH)
    currentFrameRef.current = idx
  }

  useEffect(() => {
    function onScroll() {
      if (tickingRef.current) return
      tickingRef.current = true
      requestAnimationFrame(() => {
        const el = containerRef.current
        if (!el) {
          tickingRef.current = false
          return
        }
        const rect = el.getBoundingClientRect()
        const vh = window.innerHeight
        const total = el.offsetHeight - vh
        const scrolled = Math.min(Math.max(-rect.top, 0), total)
        const p = total > 0 ? scrolled / total : 0
        setProgress(p)
        const idx = Math.min(
          frameCount - 1,
          Math.max(0, Math.floor(p * (frameCount - 1))),
        )
        if (idx !== currentFrameRef.current) drawFrame(idx)
        tickingRef.current = false
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [frameCount, ready])

  const pct = Math.round((loaded / frameCount) * 100)

  return (
    <section
      ref={containerRef}
      className={`relative ${className}`}
      style={{ height: `${scrollLength * 100}vh` }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
        {!ready && (
          <div className="absolute inset-0 flex items-center justify-center bg-zinc-950 text-zinc-100">
            <div className="flex flex-col items-center gap-4">
              <div className="font-label-caps text-label-caps text-zinc-500">
                LOADING SEQUENCE
              </div>
              <div className="w-48 h-px bg-zinc-800 overflow-hidden">
                <div
                  className="h-full bg-zinc-100 transition-[width] duration-200"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <div className="font-utility text-utility text-zinc-500 tabular-nums">
                {pct}%
              </div>
            </div>
          </div>
        )}
        {ready && (
          <div
            className="absolute inset-0"
            style={{ ['--p' as string]: progress }}
          >
            {children}
          </div>
        )}
      </div>
    </section>
  )
}
