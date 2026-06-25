"use client"

import { useEffect, useRef, useState } from "react"
import { ImageReveal } from "@/components/ui/image-reveal"

export function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    setIsLoaded(true)

    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect()
        if (rect.bottom > 0) {
          setScrollY(window.scrollY)
        }
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const stats = [
    { value: "100+", label: "Projets réalisés" },
    { value: "5+", label: "Ans d'expérience" },
    { value: "100%", label: "Clients satisfaits" },
  ]

  return (
    <section
      ref={sectionRef}
      id="accueil"
      className="relative min-h-screen flex flex-col justify-between overflow-hidden"
    >
      {/* Background Image with Parallax */}
      <div
        className="absolute inset-0 z-0"
        style={{ transform: `translateY(${scrollY * 0.3}px)` }}
      >
        <ImageReveal
          src="/images/hero.png"
          alt="Chantier de construction moderne d'un bâtiment en cours d'édification"
          priority
          className="object-cover object-center"
          sizes="100vw"
          delay={300}
        />

        {/* Overlay haut : assombrit la zone navbar pour que les liens blancs restent lisibles */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-transparent" />

        {/* Overlay bas : fait ressortir le contenu texte sur le bas de la hero */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/55 to-transparent" />

        {/* Overlay latéral gauche : renforce la lisibilité du bloc texte principal */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/75 via-primary/15 to-transparent" />
      </div>

      {/* Architectural Grid Lines */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        <div
          className="absolute left-[10%] top-0 w-px h-full bg-white/10"
          style={{ transform: `translateY(${-scrollY * 0.1}px)` }}
        />
        <div
          className="absolute left-[30%] top-0 w-px h-full bg-white/10"
          style={{ transform: `translateY(${-scrollY * 0.15}px)` }}
        />
        <div
          className="absolute right-[20%] top-0 w-px h-full bg-white/10"
          style={{ transform: `translateY(${-scrollY * 0.08}px)` }}
        />
        <div
          className="absolute top-[40%] left-0 w-full h-px bg-white/10"
          style={{ transform: `translateX(${scrollY * 0.05}px)` }}
        />
      </div>

      {/* Spacer navbar — pousse le contenu sous la navbar fixe (h-20 md:h-24) */}
      <div className="h-20 md:h-24 shrink-0 relative z-20" />

      {/* Content */}
      <div className="relative z-20 w-full max-w-[1800px] mx-auto px-6 md:px-12 lg:px-20 pb-20 md:pb-28 lg:pb-32 flex-1 flex flex-col justify-end">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-20 items-end">

          {/* Main Headline */}
          <div className="lg:col-span-7">
            <div
              className="flex items-center gap-4 mb-6"
              style={{
                transform: isLoaded ? "translateY(0)" : "translateY(20px)",
                opacity: isLoaded ? 1 : 0,
                transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s",
              }}
            >
              <div className="w-12 h-px bg-accent" />
              <span className="text-xs tracking-[0.3em] uppercase text-white/80">
                Génie Civil — Option Bâtiment
              </span>
            </div>

            <h1
              className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5.5rem] font-light leading-[1] tracking-[-0.02em] text-white"
              style={{
                transform: isLoaded ? "translateY(0)" : "translateY(60px)",
                opacity: isLoaded ? 1 : 0,
                transitionProperty: "all",
                transitionDuration: "1s",
                transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
                transitionDelay: "0.3s",
              }}
            >
              <span className="block">EKR SERVICE</span>
              <span className="block">CONSTRUCTION</span>
              <span className="block text-accent italic">Option Bâtiment</span>
            </h1>
          </div>

          {/* Supporting Text */}
          <div className="lg:col-span-5 lg:pb-2">
            <div
              className="space-y-6"
              style={{
                transform: isLoaded ? "translateY(0)" : "translateY(40px)",
                opacity: isLoaded ? 1 : 0,
                transitionProperty: "all",
                transitionDuration: "0.8s",
                transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
                transitionDelay: "0.6s",
              }}
            >
              <p className="text-base md:text-lg leading-relaxed text-white/90 max-w-md drop-shadow-sm">
                Nous accompagnons particuliers, entreprises et investisseurs dans la
                conception et la réalisation de leurs projets de construction avec
                expertise, rigueur et professionnalisme.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="/contact"
                  className="group inline-flex items-center gap-3 rounded-md bg-accent px-6 py-3.5 text-sm tracking-[0.1em] uppercase text-accent-foreground font-medium hover:bg-accent/90 transition-all duration-300 shadow-lg"
                >
                  <span>Demander un devis</span>
                  <svg
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
                <a
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-md border border-white/50 bg-white/5 px-6 py-3.5 text-sm tracking-[0.1em] uppercase text-white hover:bg-white/15 transition-all duration-300"
                >
                  Nous contacter
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div
          className="mt-14 md:mt-20 grid grid-cols-3 gap-6 md:gap-16 max-w-2xl border-t border-white/20 pt-8"
          style={{
            transform: isLoaded ? "translateY(0)" : "translateY(30px)",
            opacity: isLoaded ? 1 : 0,
            transition: "all 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.9s",
          }}
        >
          {stats.map((stat) => (
            <div key={stat.label}>
              <span className="block text-3xl md:text-4xl lg:text-5xl font-light text-white drop-shadow-sm">
                {stat.value}
              </span>
              <span className="mt-1 block text-[0.6rem] md:text-xs tracking-[0.15em] uppercase text-accent font-medium">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}