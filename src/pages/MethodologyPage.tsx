import { Reveal, Stagger, StaggerItem } from '../components/motion/Reveal'
import { WordsReveal } from '../components/motion/WordsReveal'

const heroImg =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuA0lXe7y_Fs0R-8Tg8tHaNTELq6gU7AMrlHfvmHV30Q3xOu1aiJwc6oSanFe4EgOdekipUYphFL-uqXvP3cVO6uW8mayN5EBDvRfSNaRkvqOFVP6b0GvcC8FNzwp-T4_X3m-V8pbsaDsdFQDUJzmoX3v9Lxt2yLLBpBdc-fAAAAagd9PVZb0NAdM5PaYBx-o6D5DzvLFtJC_dnkHb-lCQX2v6dta3FCuLqz9YYUuBjsI9CNcLKAzamfP9vNDxhCUJ4esLU20VnS5AQ'

const draftingImg =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuA342Bm2QpezL0crTdg9KZEW63fD6PsXzA3Sj6zdg0kmjuzRgftYxnz5G7sQkSyzVw83lCSoDZ5Xufx-jxUPvZqUGB40tiFtG5eTvdMIAnmiQ3vVzfJ5PwimxQ79pL0FszHlRpOPPOMPvk12wSQHOEHaYDf4oASWUgOqyI_hv72_bBeOj7djf49lCmeKJUwscnDqzJfPmJ7tnexNuBXYbcvh4Ct_fx2sfOgfSrHjMHrFQYuYucP-jAPp-NJAlYABYM5URwdU1CRWAM'

const materialsImg =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuB-RaKDP_fPeACII_Z7n5ikOjWx4W5xHx1qWPrtAHqjLu-HrtyLyN-co27xTPVmdN_LVpTz5dbBm5gHYB2tEz2vq_PG4NNERWTTA2Z6tqIB7lsdg9qniNylRQuQq2qgw5MWNuM0oHu3Ndp6o2ogL_OHiqkLuVbIF8NatrazY61DdQ1cYCfSgSA4bwCt8_DHTOHIg73nqBENE3TenfeA_ogcVOdbnWYfE9lvImFGu54DRXKPV5L1MCX6W922hXNqVrnlXRrgGF2yOqs'

const constructionImg =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAu7iFXUNKTBZmvfddoeKCQnxwMbl4Ccq6KUrZLYT7MT1BGpEh3qPHISx0YckJUhCzDLeH3ZtFAt_oq_QAMuY4i09nHqLFLixSKGjbSyweyoIXpJNVSpHqJmD94z-tODklRwk9j_ZCvNpWX0iwROFWynxguhRaKqrHszkaq6XzDRUTQ0mYzDKllTDXvLmC_3jn5_DXDWr8a78WtL_Vc4zfWY1vEPbpErQSQerTJRA6XBNGotALN8cUPwDXYlQg2_2MvekN8tUDjc5E'

type Phase = {
  no: string
  title: string
  desc: string
  bullets: string[]
  img: string
  alt: string
  imgFirst: boolean
}

const phases: Phase[] = [
  {
    no: '01',
    title: 'Consultation & Scope',
    desc: 'A deep dive into site assessment and vision alignment. We begin with a rigorous analysis of the physical landscape and your personal aspirations to establish a foundation of absolute clarity.',
    bullets: [
      'Site Topography Analysis',
      'Functional Requirement Mapping',
      'Budgetary Framework Definition',
    ],
    img: heroImg,
    alt: 'Consultation',
    imgFirst: false,
  },
  {
    no: '02',
    title: 'Architectural Drafting',
    desc: 'Translating vision into technical blueprints. This phase manages the complexity of permit navigation and structural engineering to ensure every line serves a structural purpose.',
    bullets: [
      'Permit & Regulatory Liaison',
      'Structural Integrity Validation',
      'Schematic Design Development',
    ],
    img: draftingImg,
    alt: 'Drafting',
    imgFirst: true,
  },
  {
    no: '03',
    title: 'Design Engineering',
    desc: 'The marriage of materiality and 3D visualization. We curate a palette of raw, high-end materials and generate hyper-realistic renders to preview the sensory experience of the final space.',
    bullets: [
      'Premium Material Sourcing',
      '3D Spatial Visualizations',
      'Interior System Integration',
    ],
    img: materialsImg,
    alt: 'Design Engineering',
    imgFirst: false,
  },
  {
    no: '04',
    title: 'Construction & Build',
    desc: 'Execution by master craftsmen. This final phase focuses on the physical realization of the blueprints, emphasizing site safety, material longevity, and flawless finishing.',
    bullets: [
      'On-Site Project Management',
      'Quality Control Audits',
      'Final Turnkey Delivery',
    ],
    img: constructionImg,
    alt: 'Construction',
    imgFirst: true,
  },
]

const values = [
  {
    icon: 'verified',
    title: 'Structural Guarantee',
    desc: 'Every project is backed by a 10-year comprehensive structural warranty, ensuring peace of mind for a decade.',
  },
  {
    icon: 'payments',
    title: 'Transparent Pricing',
    desc: 'Our fixed-cost methodology eliminates financial ambiguity. What we quote is what you pay, without hidden fees.',
  },
  {
    icon: 'chat_bubble',
    title: 'Initial Consultation',
    desc: 'We offer a complimentary exploratory session to discuss site viability and the initial scope of your project.',
  },
]

export default function MethodologyPage() {
  return (
    <div className="bg-background text-on-surface font-body-md overflow-x-hidden">
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-zinc-200">
        <div className="flex justify-between items-center px-gutter py-6 max-w-container-max mx-auto">
          <a
            className="font-headline-md text-headline-md tracking-tighter text-zinc-900"
            href="/"
          >
            BuildorasHome
          </a>
          <div className="hidden md:flex items-center gap-12">
            <a
              className="font-utility text-utility uppercase tracking-widest text-zinc-500 hover:text-zinc-900 transition-colors duration-300"
              href="/"
            >
              Works
            </a>
            <a
              className="font-utility text-utility uppercase tracking-widest text-zinc-900 font-medium border-b border-zinc-900 transition-colors duration-300"
              href="/methodology"
            >
              Methodology
            </a>
            <a
              className="font-utility text-utility uppercase tracking-widest text-zinc-500 hover:text-zinc-900 transition-colors duration-300"
              href="#"
            >
              About
            </a>
            <a
              className="font-utility text-utility uppercase tracking-widest text-zinc-500 hover:text-zinc-900 transition-colors duration-300"
              href="#"
            >
              FAQ
            </a>
          </div>
          <button
            type="button"
            className="px-8 py-2 rounded-full border border-zinc-900 bg-transparent text-zinc-900 font-medium hover:bg-zinc-900 hover:text-zinc-50 transition-all duration-500 ease-in-out"
          >
            Inquire
          </button>
        </div>
      </nav>

      <main className="pt-32">
        <section className="px-gutter py-section-padding-lg max-w-container-max mx-auto relative">
          <div className="absolute inset-0 -z-10">
            <img
              src={heroImg}
              className="w-full h-full object-cover opacity-30 grayscale"
              alt="Hero Background"
            />
            <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px]" />
          </div>
          <div className="max-w-4xl relative z-10">
            <Reveal direction="up" distance={24}>
              <p className="font-label-caps text-label-caps text-zinc-500 mb-6">
                Our Process
              </p>
            </Reveal>
            <WordsReveal
              as="h1"
              text="The Path to Precision"
              className="font-display-hero text-display-hero-mobile md:text-display-hero text-zinc-900 mb-8"
              delay={0.1}
              staggerChildren={0.12}
            />
            <Reveal direction="up" distance={32} delay={0.5}>
              <p className="font-body-lg text-body-lg text-zinc-500 max-w-2xl">
                We approach every project with the meticulous rigor of an
                architectural study. Our methodology balances structural
                integrity with aesthetic innovation, ensuring a seamless journey
                from the first sketch to the final stone.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="px-gutter py-section-padding-lg border-t border-zinc-200">
          <div className="max-w-container-max mx-auto flex flex-col gap-32">
            {phases.map((p) => (
              <div
                key={p.no}
                className="grid md:grid-cols-12 gap-12 items-center"
              >
                <Reveal
                  className={`md:col-span-5 ${
                    p.imgFirst ? '' : 'order-2 md:order-1'
                  }`}
                  direction={p.imgFirst ? 'left' : 'right'}
                  distance={60}
                >
                  <span className="font-display-hero text-zinc-100 block mb-4 leading-none">
                    {p.no}
                  </span>
                  <WordsReveal
                    as="h2"
                    text={p.title}
                    className="font-headline-md text-headline-md text-zinc-900 mb-6"
                    delay={0.1}
                  />
                  <p className="font-body-md text-body-md text-zinc-500 mb-8">
                    {p.desc}
                  </p>
                  <Stagger
                    className="space-y-4 border-l border-zinc-200 pl-6"
                    staggerChildren={0.1}
                    delayChildren={0.2}
                  >
                    {p.bullets.map((b) => (
                      <StaggerItem
                        key={b}
                        className="font-utility text-utility text-zinc-900"
                      >
                        {b}
                      </StaggerItem>
                    ))}
                  </Stagger>
                </Reveal>
                <Reveal
                  className={`md:col-span-7 overflow-hidden rounded-2xl bg-zinc-100 ${
                    p.imgFirst ? '' : 'order-1 md:order-2'
                  }`}
                  direction={p.imgFirst ? 'right' : 'left'}
                  distance={60}
                >
                  <img
                    src={p.img}
                    alt={p.alt}
                    className="w-full h-[500px] object-cover grayscale-hover"
                  />
                </Reveal>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-zinc-950 py-section-padding-lg text-zinc-100">
          <div className="max-w-container-max mx-auto px-gutter">
            <div className="grid md:grid-cols-2 gap-24 items-end mb-24">
              <WordsReveal
                as="h2"
                text="Structural Certainty."
                className="font-headline-lg text-headline-lg text-zinc-100 leading-none"
              />
              <Reveal direction="up" distance={32} delay={0.2}>
                <p className="font-body-lg text-body-lg text-zinc-400">
                  Our commitment goes beyond aesthetics. We provide a framework
                  of trust through fixed-cost modeling and a ten-year structural
                  guarantee on every build we undertake.
                </p>
              </Reveal>
            </div>
            <Stagger
              className="grid md:grid-cols-3 gap-px bg-zinc-800 border border-zinc-800"
              staggerChildren={0.15}
            >
              {values.map((v) => (
                <StaggerItem key={v.title} className="bg-zinc-950 p-12">
                  <span className="material-symbols-outlined text-zinc-500 mb-6 block">
                    {v.icon}
                  </span>
                  <h3 className="font-headline-md text-headline-md text-zinc-100 mb-4">
                    {v.title}
                  </h3>
                  <p className="font-body-md text-body-md text-zinc-500">
                    {v.desc}
                  </p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>

        <section className="px-gutter py-section-padding-lg text-center bg-surface">
          <div className="max-w-2xl mx-auto">
            <WordsReveal
              as="h2"
              text="Transform your space."
              className="font-headline-lg text-headline-lg text-zinc-900 mb-8"
            />
            <Reveal direction="up" distance={24} delay={0.3}>
              <p className="font-body-lg text-body-lg text-zinc-500 mb-12">
                Begin your journey toward a home defined by structural integrity
                and quiet luxury.
              </p>
            </Reveal>
            <Reveal direction="up" distance={24} delay={0.5}>
              <button
                type="button"
                className="w-full sm:w-auto px-10 sm:px-12 py-4 rounded-full border-2 border-zinc-900 bg-transparent text-zinc-900 font-medium hover:bg-zinc-900 hover:text-zinc-50 transition-all duration-500 ease-in-out uppercase tracking-widest text-utility"
              >
                Start a Project
              </button>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-zinc-950 border-t border-zinc-800">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center px-gutter py-section-padding-md max-w-container-max mx-auto">
          <div className="mb-8 md:mb-0">
            <a
              className="font-headline-md text-headline-md text-zinc-100 block mb-2"
              href="/"
            >
              BuildorasHome
            </a>
            <p className="font-body-md text-body-md text-zinc-500">
              © 2024 BuildorasHome. Architecture &amp; Structural Integrity.
            </p>
          </div>
          <div className="flex flex-wrap gap-8">
            <a
              className="font-body-md text-body-md text-zinc-500 hover:text-zinc-100 transition-colors duration-300"
              href="#"
            >
              Privacy Policy
            </a>
            <a
              className="font-body-md text-body-md text-zinc-500 hover:text-zinc-100 transition-colors duration-300"
              href="#"
            >
              Terms of Service
            </a>
            <a
              className="font-body-md text-body-md text-zinc-500 hover:text-zinc-100 transition-colors duration-300"
              href="#"
            >
              Journal
            </a>
            <a
              className="font-body-md text-body-md text-zinc-500 hover:text-zinc-100 transition-colors duration-300"
              href="#"
            >
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
