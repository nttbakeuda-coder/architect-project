import ScrollFrameSequence from './ScrollFrameSequence'

const FRAME_COUNT = 214

const framePath = (i: number) =>
  `/frames/ezgif-frame-${String(i + 1).padStart(3, '0')}.jpg`

export default function CinematicHero() {
  return (
    <ScrollFrameSequence
      frameCount={FRAME_COUNT}
      framePath={framePath}
      scrollLength={3}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/40 via-zinc-950/20 to-zinc-950/80" />

      <div
        className="absolute inset-0 flex items-center justify-center px-gutter"
        style={{
          opacity: 'calc(1 - var(--p) * 3)',
          transform: 'translateY(calc(var(--p) * -40px))',
        }}
      >
        <div className="max-w-container-max w-full text-center">
          <p className="font-label-caps text-label-caps text-zinc-300 mb-6 tracking-[0.4em]">
            ESTABLISHED 2014 — BROOKLYN, NY
          </p>
          <h1 className="font-display-hero text-display-hero-mobile md:text-display-hero text-zinc-50 leading-none">
            Built to <span className="italic font-light">Endure.</span>
          </h1>
        </div>
      </div>

      <div
        className="absolute inset-0 flex items-center justify-center px-gutter"
        style={{
          opacity:
            'calc(min(max(var(--p) * 3 - 0.8, 0), 1) * max(1 - (var(--p) - 0.45) * 4, 0))',
          transform:
            'translateY(calc((1 - min(max(var(--p) * 3 - 0.8, 0), 1)) * 60px))',
        }}
      >
        <div className="max-w-container-max w-full text-center">
          <p className="font-label-caps text-label-caps text-zinc-300 mb-6 tracking-[0.4em]">
            METHODOLOGY
          </p>
          <h2 className="font-display-hero text-display-hero-mobile md:text-display-hero text-zinc-50 leading-none">
            Form follows <span className="italic font-light">structure.</span>
          </h2>
        </div>
      </div>

      <div
        className="absolute inset-0 flex items-center justify-center px-gutter"
        style={{
          opacity: 'calc(max(var(--p) - 0.65, 0) * 3)',
          transform: 'translateY(calc((1 - var(--p)) * 80px))',
        }}
      >
        <div className="max-w-container-max w-full text-center">
          <h2 className="font-display-hero text-display-hero-mobile md:text-display-hero text-zinc-50 leading-none mb-10">
            Begin the <span className="italic font-light">journey.</span>
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md sm:max-w-none mx-auto">
            <button
              type="button"
              className="w-full sm:w-auto bg-zinc-50 text-zinc-950 px-8 sm:px-10 py-4 sm:py-5 rounded-full font-medium hover:bg-zinc-200 transition-colors inline-flex items-center justify-center gap-3 whitespace-nowrap"
            >
              Start a Project
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
            <button
              type="button"
              className="w-full sm:w-auto border border-zinc-100 text-zinc-100 px-8 sm:px-10 py-4 sm:py-5 rounded-full font-medium hover:bg-white/10 transition-colors whitespace-nowrap"
            >
              View Portfolio
            </button>
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-400"
        style={{ opacity: 'calc(1 - var(--p) * 4)' }}
      >
        <span className="font-label-caps text-label-caps tracking-[0.3em]">
          SCROLL
        </span>
        <span className="material-symbols-outlined animate-bounce">
          keyboard_arrow_down
        </span>
      </div>
    </ScrollFrameSequence>
  )
}
