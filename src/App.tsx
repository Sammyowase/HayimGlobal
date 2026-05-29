import { type ComponentType, type MouseEvent, useEffect, useRef, useState } from 'react'
import {
  FiArrowLeft,
  FiArrowRight,
  FiBookOpen,
  FiBriefcase,
  FiCheckCircle,
  FiHome,
  FiMail,
  FiMapPin,
  FiMenu,
  FiPhone,
  FiStar,
  FiX,
} from 'react-icons/fi'
import { GiPlantSeed } from 'react-icons/gi'
import { MdWaterDrop } from 'react-icons/md'
import logoFooter from './assets/hayim-logo-footer.png'
import logoHeader from './assets/hayim-logo-header.png'
import testimonialDavid from './assets/testimonial-david.jpg'
import testimonialElena from './assets/testimonial-elena.jpg'
import testimonialSarah from './assets/testimonial-sarah.jpg'

type Icon = ComponentType<{ className?: string }>
const currentYear = new Date(Date.now()).getFullYear()

type Service = {
  title: string
  description: string
  icon: Icon
  tone: string
}

const navigation = [
  ['Home', '#hero'],
  ['Real Estate', '/coming-soon'],
  ['Finance', '/coming-soon'],
  ['Agriculture', '/coming-soon'],
  ['Publishing', '/coming-soon'],
  ['Pure Water', '/coming-soon'],
  ['Projects', '#projects'],
] as const

const services: Service[] = [
  {
    title: 'Real Estate',
    description: 'Strategic acquisition, development, and management of premium global properties.',
    icon: FiHome,
    tone: 'bg-primary/10 text-primary',
  },
  {
    title: 'Banking & Finance',
    description: 'Innovative financial solutions and institutional wealth growth strategies.',
    icon: FiBriefcase,
    tone: 'bg-secondary/10 text-secondary',
  },
  {
    title: 'Agriculture & Farming',
    description: 'Sustainable farming practices and efficient agricultural production systems.',
    icon: GiPlantSeed,
    tone: 'bg-tertiary/10 text-tertiary',
  },
  {
    title: 'Publishing & Books',
    description: 'Empowering voices and disseminating knowledge through quality publishing.',
    icon: FiBookOpen,
    tone: 'bg-primary/10 text-primary',
  },
  {
    title: 'Pure Water',
    description: 'Clean packaged water production and distribution built around quality and reliability.',
    icon: MdWaterDrop,
    tone: 'bg-cyan-500/10 text-cyan-700',
  },
]

const heroServices: Array<Service & { className: string }> = [
  {
    title: 'Real Estate',
    description: 'Premium global properties',
    icon: FiHome,
    tone: 'bg-primary/10 text-primary',
    className: 'float-a absolute left-0 top-2',
  },
  {
    title: 'Finance',
    description: 'Institutional wealth growth',
    icon: FiBriefcase,
    tone: 'bg-secondary/10 text-secondary',
    className: 'float-b absolute right-0 top-[42%]',
  },
  {
    title: 'Agriculture',
    description: 'Sustainable production',
    icon: GiPlantSeed,
    tone: 'bg-tertiary/10 text-tertiary',
    className: 'float-c absolute bottom-20 left-20',
  },
  {
    title: 'Books & Publishing',
    description: 'Knowledge, authorship, and distribution',
    icon: FiBookOpen,
    tone: 'bg-indigo-500/10 text-indigo-700',
    className: 'float-a absolute right-10 top-8',
  },
  {
    title: 'Pure Water',
    description: 'Clean water production and supply',
    icon: MdWaterDrop,
    tone: 'bg-cyan-500/10 text-cyan-700',
    className: 'float-c absolute bottom-24 right-20',
  },
]

const whyChooseReasons = [
  'Innovation in service delivery',
  'Integrity and transparency',
  'Sustainable solutions',
  'Trusted financial and real estate systems',
  'Empowerment-focused approach',
  'Knowledge-driven development',
  'Reliable and consistent service delivery',
  'Customer-focused solutions tailored to needs',
] as const

/*
const projects = [
  ['Real Estate', 'Urban Development Heights', 'Premium commercial complex.'],
  ['Agriculture', 'Green Valley Initiative', 'Sustainable farming expansion.'],
  ['Finance', 'Global Investment Fund', 'Strategic portfolio diversification.'],
] as const
*/

const testimonials = [
  {
    image: testimonialSarah,
    name: 'Sarah Jenkins',
    role: 'Investment Director',
    quote:
      'HAYIM GLOBAL LTD provided exceptional strategic guidance that significantly accelerated our portfolio growth. Their real estate insights are unmatched.',
    stars: 5,
  },
  {
    image: testimonialDavid,
    name: 'David Chen',
    role: 'Managing Partner',
    quote:
      'Their sustainable agriculture initiatives not only deliver strong returns but also align perfectly with our ESG goals. A truly visionary partner.',
    stars: 5,
  },
  {
    image: testimonialElena,
    name: 'Elena Rodriguez',
    role: 'CFO',
    quote:
      'Professional, reliable, and deeply knowledgeable. The finance team at HAYIM has been instrumental in our latest corporate restructuring.',
    stars: 4,
  },
] as const


function App() {
  const heroRef = useRef<HTMLElement>(null)
  const [isScrolled, setIsScrolled] = useState(false)
  const [loaderState, setLoaderState] = useState<'visible' | 'leaving' | 'hidden'>('visible')
  const isComingSoon = window.location.pathname === '/coming-soon'

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 },
    )

    document.querySelectorAll('.fade-up').forEach((element) => observer.observe(element))

    const onScroll = () => setIsScrolled(window.scrollY > 50)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useEffect(() => {
    const leaveTimer = window.setTimeout(() => setLoaderState('leaving'), 850)
    const hideTimer = window.setTimeout(() => setLoaderState('hidden'), 1000)

    return () => {
      window.clearTimeout(leaveTimer)
      window.clearTimeout(hideTimer)
    }
  }, [])

  const handleHeroMouseMove = (event: MouseEvent<HTMLElement>) => {
    const hero = heroRef.current
    if (!hero) return

    const rect = hero.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width) * 100
    const y = ((event.clientY - rect.top) / rect.height) * 100
    hero.style.setProperty('--mouse-x', `${x}%`)
    hero.style.setProperty('--mouse-y', `${y}%`)
  }

  return (
    <div className="min-h-screen bg-background text-on-surface">
      {loaderState !== 'hidden' ? <PageLoader isLeaving={loaderState === 'leaving'} /> : null}
      {isComingSoon ? (
        <ComingSoon />
      ) : (
        <>
          <Header isScrolled={isScrolled} />
          <main>
            <Hero heroRef={heroRef} onMouseMove={handleHeroMouseMove} />
            <About />
            <Services />
            <WhyChooseUs />
            {/* <Projects /> */}
            <Testimonials />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </div>
  )
}

function PageLoader({ isLeaving }: { isLeaving: boolean }) {
  return (
    <div
      aria-label="Loading page"
      aria-live="polite"
      className={`fixed inset-0 z-[100] grid place-items-center bg-background/95 backdrop-blur-md transition-opacity duration-150 ${
        isLeaving ? 'opacity-0' : 'opacity-100'
      }`}
      role="status"
    >
      <div className="relative grid h-28 w-28 place-items-center">
        <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,#0153cd_70deg,transparent_140deg,transparent_360deg)] animate-spin opacity-90" />
        <div className="absolute inset-1 rounded-full bg-background" />
        <div className="absolute inset-3 rounded-full border border-primary/10 bg-white/75 shadow-[0_20px_70px_-35px_rgba(0,39,104,0.65)] backdrop-blur" />
        <div className="absolute inset-5 animate-ping rounded-full bg-secondary/10" />
        <img
          alt=""
          aria-hidden="true"
          className="relative h-16 w-16 animate-[heartbeat_1s_ease-in-out_infinite] object-contain"
          src={logoHeader}
        />
        <span className="sr-only">Loading</span>
      </div>
    </div>
  )
}

function Header({ isScrolled }: { isScrolled: boolean }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header
      className={`sticky top-0 z-50 border-b border-white/20 transition-all duration-300 ${
        isScrolled ? 'bg-background/90 shadow-lg shadow-black/5 backdrop-blur-xl' : 'bg-surface/50 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-20 w-full max-w-container-max items-center justify-between px-gutter">
        <a className="flex items-center gap-4" href="#hero">
          <img alt="HAYIM GLOBAL LTD Logo" className="h-10 w-auto object-contain" src={logoHeader} />
          <span className="block leading-none">
            <span className="block font-display text-lg font-bold tracking-tight text-primary sm:text-headline-md">
              HAYIM GLOBAL
            </span>
            <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.12em] text-on-surface-variant sm:text-xs sm:tracking-[0.16em]">
              Life in Abundance
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navigation.map(([item, href], index) => (
            <a
              className={`rounded-full px-1 py-2 font-sans text-label-sm font-semibold uppercase tracking-[0.05em] transition-colors ${
                index === 0
                  ? 'border-b-2 border-secondary text-secondary'
                  : 'text-on-surface-variant hover:text-secondary'
              }`}
              href={href}
              key={item}
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            className="hidden rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-2.5 font-sans text-label-sm font-semibold uppercase tracking-[0.05em] text-white transition-shadow hover:shadow-[0_10px_40px_-10px_rgba(30,95,216,0.4)] md:inline-flex"
            href="#contact"
          >
            Get Started
          </a>
          <button
            aria-expanded={isMenuOpen}
            aria-label="Open navigation"
            className="rounded-full p-2 text-on-surface md:hidden"
            onClick={() => setIsMenuOpen((current) => !current)}
            type="button"
          >
            <FiMenu className="h-6 w-6" />
          </button>
        </div>
      </div>
      {isMenuOpen ? (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            aria-label="Close navigation backdrop"
            className="absolute inset-0 bg-[#1b1b1d]/70 backdrop-blur-2xl"
            onClick={() => setIsMenuOpen(false)}
            type="button"
          />
          <aside className="absolute right-3 top-24 flex max-h-[calc(100dvh-7rem)] w-[min(86vw,360px)] flex-col overflow-hidden rounded-[1.75rem] border border-white/70 bg-background/95 px-5 py-5 shadow-[-24px_24px_90px_-45px_rgba(0,39,104,0.7)] backdrop-blur-2xl">
            <div className="mb-6 flex items-center justify-between border-b border-surface-variant/70 pb-4">
              <p className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-secondary">Menu</p>
              <button
                aria-label="Close navigation"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/15 text-primary transition-colors hover:bg-primary/5"
                onClick={() => setIsMenuOpen(false)}
                type="button"
              >
                <FiX className="h-5 w-5" />
              </button>
            </div>
            <nav className="grid gap-2 overflow-y-auto">
            {navigation.map(([item, href]) => (
              <a
                className="rounded-2xl border border-transparent px-4 py-3.5 font-sans text-sm font-bold uppercase tracking-[0.08em] text-on-surface-variant transition-colors hover:border-secondary/10 hover:bg-secondary/10 hover:text-secondary"
                href={href}
                key={item}
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            </nav>
            <a
              className="mt-auto inline-flex items-center justify-center rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3.5 text-sm font-bold uppercase tracking-[0.06em] text-white"
              href="#contact"
              onClick={() => setIsMenuOpen(false)}
            >
              Get Started
            </a>
          </aside>
        </div>
      ) : null}
    </header>
  )
}

function Hero({
  heroRef,
  onMouseMove,
}: {
  heroRef: React.RefObject<HTMLElement | null>
  onMouseMove: (event: MouseEvent<HTMLElement>) => void
}) {
  return (
    <section
      className="mesh-bg grid-pattern relative flex min-h-[90vh] items-center overflow-hidden pb-20 pt-10 sm:pt-16 lg:pb-section-gap lg:pt-24"
      id="hero"
      onMouseMove={onMouseMove}
      ref={heroRef}
    >
      <div className="mesh-gradient" />
      <div className="relative z-10 mx-auto w-full max-w-container-max px-gutter">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <div className="fade-up flex max-w-2xl flex-col gap-6 text-center sm:text-left lg:gap-8">
            <div className="grid justify-items-center gap-3 sm:justify-items-start">
              <p className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-on-surface-variant">
                <span className="inline-flex items-center gap-2 rounded-full border border-primary/10 bg-white/70 px-3.5 py-2 text-primary shadow-sm backdrop-blur">
                  <FiCheckCircle className="h-4 w-4 text-secondary" />
                  RC No. 8701518 · Incorporated 2025
                </span>
              </p>
              {/* <div className="inline-flex w-fit items-center gap-2 rounded-full border border-secondary/20 bg-secondary/10 px-4 py-1.5">
                <span className="h-2 w-2 rounded-full bg-secondary" />
                <span className="font-sans text-label-sm font-semibold uppercase tracking-[0.05em] text-secondary">
                  Global Enterprise Solutions
                </span>
              </div> */}
            </div>
            <h1 className="mx-auto max-w-[11ch] font-display text-[clamp(2.65rem,14vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.02em] text-on-surface sm:mx-0 sm:max-w-none sm:leading-[1.1]">
              Building Wealth, <br className="hidden md:block" />
              <span className="blue-gradient-text">Innovation</span> &amp; <br className="hidden md:block" />
              Opportunity.
            </h1>
            <p className="mx-auto max-w-xl text-base leading-7 text-on-surface-variant sm:mx-0 sm:text-body-lg">
             HAYIM GLOBAL LIMITED is a diversified company focused on digital banking, real estate, farming, and publishing. We deliver reliable financial services, sustainable housing, quality agricultural products, and educational resources.
<br /> <br />
With innovation and integrity, we remain a trusted partner for growth, empowerment, and lasting impact.
            </p>
            <div className="grid gap-3 pt-2 sm:flex sm:flex-wrap sm:items-center sm:gap-4 sm:pt-4">
              <a
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-8 py-3.5 font-sans text-label-sm font-semibold uppercase tracking-[0.05em] text-white transition-shadow hover:shadow-[0_10px_40px_-10px_rgba(30,95,216,0.4)] sm:w-auto"
                href="/coming-soon"
              >
                Explore Services
                <FiArrowRight className="h-4 w-4" />
              </a>
              <a
                className="inline-flex w-full items-center justify-center rounded-full border-2 border-primary px-8 py-3.5 font-sans text-label-sm font-semibold uppercase tracking-[0.05em] text-primary transition-colors hover:bg-primary/5 sm:w-auto"
                href="#contact"
              >
                Contact Us
              </a>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-2 sm:hidden">
              {heroServices.map((service) => {
                const IconComponent = service.icon

                return (
                  <a
                    className="rounded-2xl border border-white/70 bg-white/70 p-4 text-left shadow-sm backdrop-blur"
                    href="/coming-soon"
                    key={service.title}
                  >
                    <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-full ${service.tone}`}>
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <p className="font-display text-sm font-bold leading-tight text-on-surface">{service.title}</p>
                  </a>
                )
              })}
            </div>
          </div>

          <div className="fade-up stagger-1 relative hidden h-[640px] lg:block">
            <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-primary/10 via-secondary/10 to-cyan-400/10 blur-2xl" />
            {heroServices.map((service) => (
              <FloatingCard {...service} key={service.title} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function FloatingCard({ className, description, icon: IconComponent, title, tone }: Service & { className: string }) {
  return (
    <a aria-label={`${title} coming soon`} className={`glass-card block w-64 rounded-3xl p-6 ${className}`} href="/coming-soon">
      <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-full ${tone}`}>
        <IconComponent className="h-6 w-6" />
      </div>
      <h3 className="mb-2 font-display text-lg font-semibold text-on-surface">{title}</h3>
      <p className="text-sm text-on-surface-variant">{description}</p>
    </a>
  )
}

function ComingSoon() {
  const upcomingServices = ['Real Estate', 'Finance', 'Agriculture', 'Publishing', 'Pure Water']

  return (
    <main className="mesh-bg grid-pattern relative min-h-screen overflow-hidden px-gutter py-8">
      <div className="mesh-gradient" />
      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-container-max flex-col">
        <header className="flex items-center justify-between py-4">
          <a className="flex w-fit items-center gap-4" href="/#hero">
            <img alt="HAYIM GLOBAL LTD Logo" className="h-11 w-auto object-contain" src={logoHeader} />
            <span className="hidden font-display text-headline-md font-bold tracking-tight text-primary sm:block">
              HAYIM GLOBAL
            </span>
          </a>
          <div className="flex items-center gap-3">
            <a
              aria-label="Back to home"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary/20 text-primary transition-colors hover:bg-primary/5"
              href="/#hero"
            >
              <FiArrowLeft className="h-5 w-5" />
            </a>
            <a
              className="hidden rounded-full border border-primary/20 px-5 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary/5 sm:inline-flex"
              href="/#projects"
            >
              Projects
            </a>
          </div>
        </header>

        <section className="grid flex-1 items-center gap-12 py-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="max-w-3xl">
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-secondary/15 bg-white/70 px-4 py-2 shadow-sm backdrop-blur">
              <span className="h-2.5 w-2.5 rounded-full bg-secondary" />
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-secondary">Division pages in progress</span>
            </div>

            <h1 className="max-w-4xl font-display text-[clamp(2.75rem,7vw,5.75rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-on-surface">
              Dedicated service portals are being refined.
            </h1>
            <p className="mt-8 max-w-2xl text-body-lg text-on-surface-variant">
              We are preparing focused pages for each HAYIM GLOBAL division with clearer offers, project details, and
              direct enquiry paths. The main enterprise overview remains available while this work is completed.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-secondary"
                href="/#hero"
              >
                Return Home
                <FiArrowRight className="h-4 w-4" />
              </a>
              <a
                className="rounded-full border-2 border-primary px-7 py-3.5 text-sm font-bold uppercase tracking-[0.06em] text-primary transition-colors hover:bg-primary/5"
                href="mailto:info@hayimglobal.com"
              >
                Contact Office
              </a>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/70 bg-white/65 p-5 shadow-[0_24px_90px_-55px_rgba(0,39,104,0.55)] backdrop-blur-xl sm:p-8">
            <div className="mb-8 flex items-start justify-between gap-6">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-secondary">Rollout queue</p>
                <h2 className="mt-2 font-display text-3xl font-bold text-primary">Service pages</h2>
              </div>
              <div className="rounded-full bg-secondary/10 px-4 py-2 text-sm font-bold text-secondary">5 divisions</div>
            </div>

            <div className="space-y-3">
              {upcomingServices.map((service, index) => (
                <div
                  className="flex items-center justify-between gap-4 rounded-2xl border border-surface-variant/70 bg-white/70 px-4 py-4"
                  key={service}
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display text-lg font-bold text-on-surface">{service}</span>
                  </div>
                  <span className="rounded-full bg-surface-container px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-on-surface-variant">
                    Soon
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl bg-[#1b1b1d] p-5 text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-secondary-fixed">Need information now?</p>
              <p className="mt-3 text-white/70">Email the corporate office and the relevant division will follow up.</p>
              <a className="mt-5 inline-flex items-center gap-2 font-semibold text-secondary-fixed hover:text-white" href="mailto:info@hayimglobal.com">
                info@hayimglobal.com
                <FiArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

function About() {
  return (
    <section className="bg-surface py-24" id="about">
      <div className="mx-auto w-full max-w-container-max px-gutter">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <div className="fade-up">
            <h2 className="mb-6 font-display text-headline-lg font-bold tracking-[-0.01em] text-primary">
              Our Story, Mission &amp; Vision
            </h2>
            <div className="space-y-6">
              {[
                ['Our Story', 'Founded on principles of integrity and foresight, HAYIM GLOBAL LTD has grown into a multifaceted enterprise, dedicated to shaping industries and fostering sustainable global wealth.'],
                ['Mission', 'At Hayim Global Limited, we deliver innovative financial, real estate, agricultural, and educational solutions, empowering communities with integrity, sustainability, and excellence to create lasting opportunities for growth and abundance.'],
                ['Vision', 'Our vision is to be a global leader in providing innovative solutions across banking, real estate, agriculture, and education. We aspire to empower individuals and communities with opportunities that foster growth, sustainability, and knowledge, while building a legacy of integrity, excellence, and lasting impact for future generations.'],
              ].map(([title, copy]) => (
                <div key={title}>
                  <h3 className="mb-2 font-display text-headline-md font-semibold text-secondary">{title}</h3>
                  <p className="text-body-lg text-on-surface-variant">{copy}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="fade-up stagger-1 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <Metric label="Core Industries" value="5" />
            <Metric className="sm:translate-y-8" label="Client Commitment" value="100%" />
            <Metric className="sm:col-span-2" label="Expanding horizons beyond borders." value="Global Vision" />
          </div>
        </div>
      </div>
    </section>
  )
}

function Metric({ className = '', label, value }: { className?: string; label: string; value: string }) {
  return (
    <div className={`glass-card rounded-3xl p-8 text-center ${className}`}>
      <h4 className="mb-2 font-display text-[clamp(2rem,5vw,4rem)] font-bold leading-tight text-primary">{value}</h4>
      <p className="font-semibold text-on-surface-variant">{label}</p>
    </div>
  )
}

function Services() {
  return (
    <section className="bg-surface-container-low py-24" id="services">
      <div className="mx-auto w-full max-w-container-max px-gutter">
        <SectionIntro
          eyebrow=""
          title="Our Premium Services"
          copy="Discover our diversified portfolio of industry-leading solutions designed for growth and sustainability."
        />
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <ServiceCard index={index} key={service.title} service={service} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ServiceCard({ index, service }: { index: number; service: Service }) {
  const IconComponent = service.icon

  return (
    <article className={`glass-card fade-up rounded-3xl p-8 ${index % 2 ? 'stagger-1' : ''}`}>
      <div className={`mb-6 flex h-16 w-16 items-center justify-center rounded-full ${service.tone}`}>
        <IconComponent className="h-8 w-8" />
      </div>
      <h3 className="mb-3 font-display text-headline-md font-semibold text-on-surface">{service.title}</h3>
      <p className="text-body-md text-on-surface-variant">{service.description}</p>
    </article>
  )
}

function WhyChooseUs() {
  return (
    <section className="bg-[#1b1b1d] py-24" id="why-us">
      <div className="mx-auto w-full max-w-container-max px-gutter">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="fade-up">
            <p className="mb-4 font-sans text-label-sm font-semibold uppercase tracking-[0.14em] text-secondary-fixed">
              Why Choose Us
            </p>
            <h2 className="max-w-2xl font-display text-headline-lg font-bold tracking-[-0.01em] text-white">
              We don’t just offer services.
            </h2>
            <p className="mt-6 max-w-2xl text-body-lg text-white/70">
              We create opportunities, empower communities, and deliver excellence.
            </p>
          </div>

          <div className="fade-up stagger-1 rounded-[2rem] border border-white/10 bg-white/[0.06] p-5 backdrop-blur-xl sm:p-8">
            <h3 className="mb-6 font-display text-headline-md font-semibold text-white">Key Reasons</h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {whyChooseReasons.map((reason) => (
                <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.05] p-4" key={reason}>
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-secondary-fixed/15 text-secondary-fixed">
                    <FiCheckCircle className="h-3.5 w-3.5" />
                  </span>
                  <p className="text-sm font-medium leading-6 text-white/78">{reason}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/*
function Projects() {
  return (
    <section className="bg-surface py-24" id="projects">
      <div className="mx-auto w-full max-w-container-max px-gutter">
        <div className="fade-up mb-12 flex items-end justify-between gap-6">
          <div>
            <h2 className="mb-2 font-display text-headline-lg font-bold tracking-[-0.01em] text-primary">
              Featured Projects
            </h2>
            <p className="text-body-lg text-on-surface-variant">A glimpse into our recent successful ventures.</p>
          </div>
          <a className="hidden items-center gap-2 font-semibold text-secondary hover:underline sm:flex" href="#projects">
            View All <FiArrowRight className="h-4 w-4" />
          </a>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map(([category, title, description], index) => (
            <article className={`fade-up group cursor-pointer ${index ? `stagger-${index}` : ''}`} key={title}>
              <div className="relative mb-4 aspect-[4/3] overflow-hidden rounded-3xl bg-surface-variant">
                <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(0,39,104,0.1),rgba(1,83,205,0.22))] transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-x-8 bottom-8 h-20 rounded-full bg-white/30 blur-3xl" />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-primary backdrop-blur-sm">
                  {category}
                </span>
              </div>
              <h3 className="mb-1 font-display text-headline-md font-semibold text-on-surface transition-colors group-hover:text-secondary">
                {title}
              </h3>
              <p className="text-body-md text-on-surface-variant">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
*/

function Testimonials() {
  return (
    <section className="bg-surface-container-low py-24" id="testimonials">
      <div className="mx-auto w-full max-w-container-max px-gutter">
        <SectionIntro copy="" eyebrow="" title="Client Success Stories" />
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map(({ image, name, quote, role, stars }, index) => (
            <article className={`glass-card fade-up rounded-3xl p-8 ${index ? `stagger-${index}` : ''}`} key={name}>
              <div className="mb-4 flex text-yellow-400">
                {Array.from({ length: 5 }, (_, starIndex) => (
                  <FiStar className={`h-5 w-5 ${starIndex < stars ? 'fill-current' : ''}`} key={starIndex} />
                ))}
              </div>
              <p className="mb-6 text-body-lg text-on-surface-variant">"{quote}"</p>
              <div className="flex items-center gap-4">
                <img
                  alt={`${name} portrait`}
                  className="h-12 w-12 rounded-full border-2 border-white object-cover shadow-sm"
                  src={image}
                />
                <div>
                  <h4 className="font-bold text-on-surface">{name}</h4>
                  <p className="text-sm text-on-surface-variant">{role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="bg-surface py-24" id="contact">
      <div className="mx-auto w-full max-w-container-max px-gutter">
        <div className="fade-up flex flex-col overflow-hidden rounded-[2rem] bg-[#1b1b1d] shadow-2xl md:flex-row">
          <div className="w-full bg-white p-8 sm:p-12 md:w-1/2 lg:p-24">
            <h2 className="mb-4 font-display text-headline-lg font-bold tracking-[-0.01em] text-primary">
              Get in Touch
            </h2>
            <p className="mb-8 text-body-md text-on-surface-variant">
              Reach out to discuss investment opportunities or potential partnerships.
            </p>
            <form className="space-y-6">
              <Input id="name" label="Full Name" placeholder="John Doe" />
              <Input id="email" label="Email Address" placeholder="john@company.com" type="email" />
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-on-surface">Message</span>
                <textarea
                  className="h-32 w-full resize-none rounded-xl border border-surface-variant px-4 py-3 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
                  id="message"
                  placeholder="How can we help you?"
                />
              </label>
              <button className="w-full rounded-xl bg-primary py-4 font-semibold text-white transition-colors hover:bg-secondary" type="submit">
                Send Message
              </button>
            </form>
          </div>
          <div className="relative flex w-full flex-col justify-center overflow-hidden p-8 text-white sm:p-12 md:w-1/2 lg:p-24">
            <div className="absolute inset-0 opacity-10 [background-image:radial-gradient(circle,#fff_2px,transparent_2px)] [background-size:20px_20px]" />
            <div className="relative z-10">
              <h3 className="mb-8 font-display text-headline-md font-semibold text-secondary-fixed">
                Contact Information
              </h3>
              <div className="space-y-6">
                <ContactLine icon={FiMapPin} title="Address">
                  218 Ogolonto Bus Stop, Lagos Road,
                  <br />
                  Ikorodu, Lagos State, Nigeria
                </ContactLine>
                <ContactLine icon={FiMail} title="Email Us">
                  Hayimgloballimited@gmaol.com
                </ContactLine>
                <ContactLine icon={FiPhone} title="Call Us">
                  +23470-000-Hayim
                  <br />
                  +234-906-610-9738
                </ContactLine>
                <ContactLine icon={FiCheckCircle} title="CEO / Contact Person">
                  Dr. Jude Olumide Oyamakinde
                </ContactLine>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Input({ id, label, placeholder, type = 'text' }: { id: string; label: string; placeholder: string; type?: string }) {
  return (
    <label className="block" htmlFor={id}>
      <span className="mb-2 block text-sm font-semibold text-on-surface">{label}</span>
      <input
        className="w-full rounded-xl border border-surface-variant px-4 py-3 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
        id={id}
        placeholder={placeholder}
        type={type}
      />
    </label>
  )
}

function ContactLine({ children, icon: IconComponent, title }: { children: React.ReactNode; icon: Icon; title: string }) {
  return (
    <div className="flex items-start gap-4">
      <IconComponent className="mt-1 h-5 w-5 text-secondary-fixed" />
      <div>
        <h4 className="text-lg font-semibold">{title}</h4>
        <p className="text-white/70">{children}</p>
      </div>
    </div>
  )
}

function Footer() {
  const columns = [
    ['Company', 'About Us', 'Careers', 'Global Offices', 'Contact'],
    ['Services', 'Real Estate', 'Finance', 'Agriculture', 'Publishing', 'Pure Water'],
    ['Legal', 'CAC · RC 8701518', 'FIRS · 33594386', 'SCUML · SC 251518905'],
  ]

  return (
    <footer className="border-t border-white/10 bg-[#1b1b1d]">
      <div className="fade-up mx-auto flex max-w-container-max flex-col items-center justify-between gap-12 px-gutter py-24 md:flex-row">
        <div className="flex max-w-sm flex-col items-center gap-6 md:items-start">
          <img alt="HAYIM GLOBAL LTD Logo" className="h-16 w-auto object-contain" src={logoFooter} />
          <p className="text-center text-body-md text-white/60 md:text-left">
            Building Wealth, Innovation &amp; Opportunity Across Industries.
          </p>
        </div>
        <div className="grid w-full grid-cols-2 gap-8 text-center md:w-auto md:grid-cols-3 md:text-left">
          {columns.map(([title, ...links], index) => (
            <div className={index === 2 ? 'col-span-2 md:col-span-1' : ''} key={title}>
              <h4 className="mb-4 font-semibold text-white">{title}</h4>
              <div className="flex flex-col gap-2">
                {links.map((link) => (
                  <a className="text-sm text-white/60 transition-colors hover:text-white" href="#hero" key={link}>
                    {link}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/5 py-6">
        <div className="mx-auto max-w-container-max px-gutter text-center">
          <p className="text-sm text-white/40">© {currentYear} HAYIM GLOBAL LTD. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

function SectionIntro({ copy, dark = false, title }: { copy: string; dark?: boolean; eyebrow: string; title: string }) {
  return (
    <div className="fade-up mb-16 text-center">
      <h2 className={`mb-4 font-display text-headline-lg font-bold tracking-[-0.01em] ${dark ? 'text-white' : 'text-primary'}`}>
        {title}
      </h2>
      {copy ? <p className={`mx-auto max-w-2xl text-body-lg ${dark ? 'text-white/70' : 'text-on-surface-variant'}`}>{copy}</p> : null}
    </div>
  )
}

export default App
