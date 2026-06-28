import CinematicHero from '../components/CinematicHero'
import { Reveal, Stagger, StaggerItem } from '../components/motion/Reveal'
import { WordsReveal } from '../components/motion/WordsReveal'
import { CountUp } from '../components/motion/CountUp'

const heritageImg =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAPB-QYVIq4pLqYq7BCCLkt3UuKGljDoBHwMXDxglj-XSzbyl6vdcOEFBVcL741sTS9rUToS2GFlRY2eZKhxoBhaHOy3KDsaA6BTIwPqnjDc-SmsAYSHVyw3SPzTjVFvQPMr30JvauteizYiOoyN-XQ1ZaHenVdaxg32qBoPvZ8QtkAqB7sVvj5nv1et-q8PcJc-cV-b6FaWNHpDn7UyUQhnmUTMDJY-WSKmVgqo9ATwGhpdR7cWoJFCSpSgIySR-Fqb-UAVqNxmWQ'

const minimalistImg =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAIIQyGDg0firWQx9DOi39LhHt9nHC9Hl9I-fpwOg8umnVtE3JLurXbtyYSKPiJlEeW6BvJ9qo7mFIzVXKWhJmqUvPMYq3lRz5xQgEOqyOGVN1JtGwPrmpKxAy-x6Z2p7-aC1jsxG1PQwsZuFSWlymSakVe7YImzN8IpbS9TzGkK_RxxsCZcLg1nmhiM6gBFs6PQM-ixefP7wH3DnvAdzA134aPWlqx_HEnZmtqLHFLs7L69dTuVMP_8Y6ipNUbBOvNravAN0s90rE'

const structuralImg =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBiogr93v16yShlzfu4fneT5OGWUUJqhVkZaimFPk-NZH0ok7Uh6FpKk36amBv5wWYrP-tJSrXx6ykHd6lCdllYXBIuw9QDwrX5kfw2IbEvJHjR0TASeR46ZERIzudPolWZMUR0jlmnsRw2542N_NcCEDTICFez2q7wib6Hq-NlUUo3dd8HJ0nPL6B9zwAE7Lm8jGpEsmH1CRwBSHpeV4HV3UCJ1gec2-UqTbrz4FGAZql15Kf0yvxg95gvXsw9XTv_YKg4aQLSsDI'

const consultImg =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCjBTtRW8C1RpvRDvcY8tVgfhqLHxp6nebnUXhjhdD63LmTqeeQBmU9thGRbpU5DfrT4OoBEI2MUVVuQnWI1YT3wszQf8izifstAPP2IyVLlt_npH3cg21a9akOCpFNfs0MasyORRwwEi_40gv5_SiyI4fxHyuU--D5rPYXeNB7iiZ3JyU7neS1H-4XZBavJ0D7cx5S-E46bIgtBz2-NnPogkKTUEMyNX9xgmb8uKlRtnHMtVLw7eUNAVY5aBXb7zez3fMixMVsTJY'

const draftingImg =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuB4ekdZbiNKBKk_HK4_U4tCleIB4hKuBQlwlmhDhXsGY80hXo53gT3pdg4z739PhiIAgrX8_jSMQ7EC4tn1BgtVVOd7fFiJ7hnAdmL2YmSTgBLPSEkiYUiPWoxvNzddFeDLB2ILbs5BQw6Z5TYEqzIOr1YOyBGwF_wr4ItD1cXFsRwOfFwbUsutfzAkMHOaU9EGhIdVS3w0Lm_45LXbILNoYB6DWDo2P_KzrSl1Cs58FDDZaiVB9PW4VPaCW9X8mcEmxpTqYOpfP8k'

const engineeringImg =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuARTL1kAlY2iy9gV2U7YwJyqFqG-gXNSdxpk8sdrd2lCm2NI1J8IuRUMKi7o3lBmW7Npnbk1K20oMezhsZV1hkJdwZ03t-Hk0FbN5yBcFdc5mwqEhKYEbUc37iaSJYt19T_IT1OznMaZcBap9UlVT6WcYYXMHtG4214Z1Q2v4M47b52qK-IcHmk2e2Fp2eP14DALTVlqXGp7igys18qsefHwVDeeD7jnXMdvBmmfOUfl3BIn0cVLwf9lsgdkqBtquaQq5FhdMnbZaU'

export default function LandingPage() {
  return (
    <div className="bg-background text-zinc-900 font-body-md selection:bg-zinc-900 selection:text-zinc-50">
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-zinc-200 transition-all duration-500 ease-in-out">
        <div className="flex justify-between items-center px-gutter py-6 max-w-container-max mx-auto">
          <div className="font-headline-md text-headline-md tracking-tighter text-zinc-900">
            BuildorasHome
          </div>
          <div className="hidden md:flex gap-12 items-center">
            <a
              className="font-utility text-utility uppercase tracking-widest text-zinc-900 font-medium border-b border-zinc-900 transition-colors duration-300"
              href="#"
            >
              Works
            </a>
            <a
              className="font-utility text-utility uppercase tracking-widest text-zinc-500 hover:text-zinc-900 transition-colors duration-300"
              href="#"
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
            className="rounded-full border border-zinc-900 px-8 py-2 text-zinc-900 hover:bg-zinc-900 hover:text-zinc-50 transition-all duration-300 font-medium"
          >
            Inquire
          </button>
        </div>
      </nav>

      <CinematicHero />

      <section className="py-section-padding-lg bg-zinc-50">
        <div className="max-w-container-max mx-auto px-gutter">
          <Stagger
            className="grid grid-cols-1 md:grid-cols-3 gap-16 border-t border-zinc-200 pt-16"
            staggerChildren={0.18}
          >
            {[
              {
                label: 'EXPERIENCE',
                to: 10,
                suffix: '+',
                duration: 1.8,
                desc: 'Years of specialized expertise in structural integrity and modern aesthetics.',
              },
              {
                label: 'DELIVERY',
                to: 450,
                suffix: '',
                duration: 2.4,
                desc: 'Completed high-end residential projects across North America.',
              },
              {
                label: 'SATISFACTION',
                to: 280,
                suffix: '',
                duration: 2.2,
                desc: 'Happy clients living in spaces designed for longevity and comfort.',
              },
            ].map((s) => (
              <StaggerItem key={s.label}>
                <span className="font-label-caps text-label-caps text-zinc-400 mb-4 block">
                  {s.label}
                </span>
                <h3 className="font-headline-lg text-headline-lg text-zinc-900 tabular-nums">
                  <CountUp to={s.to} suffix={s.suffix} duration={s.duration} />
                </h3>
                <p className="font-body-lg text-body-lg text-zinc-500 mt-2">
                  {s.desc}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="py-section-padding-lg">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="flex justify-between items-end mb-16">
            <div className="max-w-2xl">
              <Reveal direction="up" distance={24}>
                <span className="font-label-caps text-label-caps text-zinc-400 block mb-6">
                  CURATED PORTFOLIO
                </span>
              </Reveal>
              <WordsReveal
                as="h2"
                text="Selected Works"
                className="font-headline-lg text-headline-lg text-zinc-900"
                delay={0.1}
              />
            </div>
            <div className="hidden md:block">
              <Reveal direction="left" distance={24} delay={0.3}>
                <span className="text-zinc-400 italic">
                  Exploring architectural boundaries
                </span>
              </Reveal>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <Reveal
              className="md:col-span-7 group cursor-pointer overflow-hidden rounded-2xl"
              direction="up"
              distance={60}
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  className="w-full h-full object-cover grayscale-hover"
                  src={heritageImg}
                  alt="The Heritage Revival, Brooklyn"
                />
              </div>
              <div className="mt-6 flex justify-between items-start">
                <div>
                  <h4 className="font-headline-md text-headline-md text-zinc-900">
                    The Heritage Revival
                  </h4>
                  <p className="text-zinc-500">Brooklyn, NY</p>
                </div>
                <span className="material-symbols-outlined text-zinc-900 group-hover:translate-x-2 transition-transform">
                  north_east
                </span>
              </div>
            </Reveal>

            <Reveal
              className="md:col-span-5 group cursor-pointer overflow-hidden rounded-2xl mt-12 md:mt-24"
              direction="up"
              distance={60}
              delay={0.15}
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  className="w-full h-full object-cover grayscale-hover"
                  src={minimalistImg}
                  alt="Minimalist Haven, Austin"
                />
              </div>
              <div className="mt-6 flex justify-between items-start">
                <div>
                  <h4 className="font-headline-md text-headline-md text-zinc-900">
                    Minimalist Haven
                  </h4>
                  <p className="text-zinc-500">Austin, TX</p>
                </div>
                <span className="material-symbols-outlined text-zinc-900 group-hover:translate-x-2 transition-transform">
                  north_east
                </span>
              </div>
            </Reveal>

            <Reveal
              className="md:col-span-5 md:col-start-2 group cursor-pointer overflow-hidden rounded-2xl"
              direction="up"
              distance={60}
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  className="w-full h-full object-cover grayscale-hover"
                  src={structuralImg}
                  alt="Structural Void, Seattle"
                />
              </div>
              <div className="mt-6 flex justify-between items-start">
                <div>
                  <h4 className="font-headline-md text-headline-md text-zinc-900">
                    Structural Void
                  </h4>
                  <p className="text-zinc-500">Seattle, WA</p>
                </div>
                <span className="material-symbols-outlined text-zinc-900 group-hover:translate-x-2 transition-transform">
                  north_east
                </span>
              </div>
            </Reveal>

            <div className="md:col-span-6 md:col-start-7 flex items-center">
              <WordsReveal
                as="p"
                text="“Architecture is the learned game, correct and magnificent, of forms assembled in the light.”"
                className="font-headline-md text-headline-md text-zinc-400 leading-tight italic"
                staggerChildren={0.05}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-section-padding-lg bg-zinc-950 text-zinc-100 overflow-hidden">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-4">
              <Reveal direction="up" distance={24}>
                <span className="font-label-caps text-label-caps text-zinc-500 block mb-6">
                  OUR PROCESS
                </span>
              </Reveal>
              <WordsReveal
                as="h2"
                text="Architectural Rigor."
                className="font-headline-lg text-headline-lg leading-tight mb-8"
                delay={0.1}
              />
              <Reveal direction="up" distance={32} delay={0.3}>
                <p className="text-zinc-400 font-body-lg">
                  Every project follows a strict three-phase methodology to
                  ensure that design vision meets structural reality without
                  compromise.
                </p>
              </Reveal>
            </div>
            <Stagger
              className="md:col-span-7 md:col-start-6 divide-y divide-zinc-800"
              staggerChildren={0.18}
            >
              {[
                {
                  no: '01',
                  title: 'Consultation',
                  desc: 'We begin by understanding the lifestyle, site constraints, and the emotional resonance you seek in your home.',
                  img: consultImg,
                },
                {
                  no: '02',
                  title: 'Drafting',
                  desc: 'Translating ideas into precise technical drawings where every millimeter is considered for flow and function.',
                  img: draftingImg,
                },
                {
                  no: '03',
                  title: 'Engineering',
                  desc: 'The final bridge between art and science. Ensuring structural integrity that lasts generations.',
                  img: engineeringImg,
                },
              ].map((step) => (
                <StaggerItem
                  key={step.no}
                  className="group py-12 flex flex-col md:flex-row md:items-center justify-between cursor-pointer transition-all hover:pl-4"
                >
                  <div className="flex items-start gap-12">
                    <span className="font-headline-md text-headline-md text-outline">
                      {step.no}
                    </span>
                    <div>
                      <h3 className="font-headline-md text-headline-md mb-2">
                        {step.title}
                      </h3>
                      <p className="text-zinc-500 max-w-md">{step.desc}</p>
                    </div>
                  </div>
                  <div className="hidden md:block opacity-0 group-hover:opacity-100 transition-opacity w-32 h-20 rounded-lg overflow-hidden grayscale">
                    <img
                      className="w-full h-full object-cover"
                      src={step.img}
                      alt={step.title}
                    />
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      <section className="py-section-padding-lg">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-4">
              <WordsReveal
                as="h2"
                text="Frequently Asked"
                className="font-headline-md text-headline-md text-zinc-900 mb-6"
              />
              <Reveal direction="up" distance={24} delay={0.2}>
                <p className="text-zinc-500">
                  Clarifying the path to your future residence.
                </p>
              </Reveal>
            </div>
            <Stagger
              className="md:col-span-8 divide-y divide-zinc-200"
              staggerChildren={0.14}
            >
              {[
                {
                  q: 'What is the typical timeline for a custom build?',
                  a: 'Depending on the complexity and scale, most projects move from initial concept to completion within 12 to 18 months, including the rigorous permitting phase.',
                },
                {
                  q: 'Do you handle local municipal permits?',
                  a: 'Yes, our engineering phase includes full liaison with local authorities to ensure all designs meet and exceed zoning and building codes.',
                },
                {
                  q: 'Can you work within an existing architectural shell?',
                  a: "Absolutely. We specialize in 'Adaptive Reuse' and 'Heritage Revivals', breathing modern structural integrity into historic foundations.",
                },
              ].map((item) => (
                <StaggerItem key={item.q} className="py-8 group cursor-pointer">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="font-body-lg font-bold text-zinc-900">
                      {item.q}
                    </h4>
                    <span className="material-symbols-outlined transition-transform duration-300 group-hover:rotate-45">
                      add
                    </span>
                  </div>
                  <p className="text-zinc-500 max-h-0 overflow-hidden transition-all duration-500 group-hover:max-h-40">
                    {item.a}
                  </p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      <footer className="bg-zinc-950 border-t border-zinc-800 transition-opacity duration-300">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center px-gutter py-section-padding-md max-w-container-max mx-auto">
          <div className="mb-12 md:mb-0">
            <div className="font-headline-md text-headline-md text-zinc-100 mb-4">
              BuildorasHome
            </div>
            <p className="text-zinc-500 font-body-md max-w-xs">
              © 2024 BuildorasHome. Architecture &amp; Structural Integrity.
            </p>
          </div>
          <div className="flex flex-wrap gap-8 md:gap-16">
            <div className="flex flex-col gap-4">
              <span className="font-label-caps text-label-caps text-zinc-600">
                RESOURCES
              </span>
              <a
                className="text-zinc-500 hover:text-zinc-100 transition-colors duration-300 font-body-md"
                href="#"
              >
                Journal
              </a>
              <a
                className="text-zinc-500 hover:text-zinc-100 transition-colors duration-300 font-body-md"
                href="#"
              >
                Methodology
              </a>
            </div>
            <div className="flex flex-col gap-4">
              <span className="font-label-caps text-label-caps text-zinc-600">
                LEGAL
              </span>
              <a
                className="text-zinc-500 hover:text-zinc-100 transition-colors duration-300 font-body-md"
                href="#"
              >
                Privacy Policy
              </a>
              <a
                className="text-zinc-500 hover:text-zinc-100 transition-colors duration-300 font-body-md"
                href="#"
              >
                Terms of Service
              </a>
            </div>
            <div className="flex flex-col gap-4">
              <span className="font-label-caps text-label-caps text-zinc-600">
                CONNECT
              </span>
              <a
                className="text-zinc-500 hover:text-zinc-100 transition-colors duration-300 font-body-md underline"
                href="#"
              >
                Contact
              </a>
              <a
                className="text-zinc-500 hover:text-zinc-100 transition-colors duration-300 font-body-md"
                href="#"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
