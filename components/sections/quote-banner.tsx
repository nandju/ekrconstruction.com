"use client"

import { useEffect, useRef, useState } from "react"

export function QuoteBanner() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-36 bg-primary text-primary-foreground overflow-hidden"
    >
      {/* Decorative architectural lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute left-[15%] top-0 h-full w-px bg-primary-foreground/[0.06]" />
        <div className="absolute left-[50%] top-0 h-full w-px bg-primary-foreground/[0.06]" />
        <div className="absolute left-[85%] top-0 h-full w-px bg-primary-foreground/[0.06]" />
      </div>

      {/* Gold glow accent */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-64 w-[40rem] rounded-full bg-accent/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-6 md:px-12 text-center">
        <div
          className="flex items-center justify-center gap-4 mb-8"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          <div className="h-px w-10 bg-accent" />
          <span className="text-xs tracking-[0.3em] uppercase text-accent">Notre mission</span>
          <div className="h-px w-10 bg-accent" />
        </div>

        <h2
          className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-[1.15] tracking-[-0.01em] text-pretty"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(40px)",
            transition: "all 1s cubic-bezier(0.16, 1, 0.3, 1) 0.15s",
          }}
        >
          NOTRE VOCATION, C&apos;EST DE TRANSFORMER VOTRE RÊVE DE CONSTRUIRE EN UNE{" "}
          <span className="relative inline-block text-accent italic">
            RÉALITÉ
            <span
              className="absolute -bottom-1 left-0 h-px bg-accent"
              style={{
                width: isVisible ? "100%" : "0%",
                transition: "width 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.8s",
              }}
            />
          </span>
          .
        </h2>

        <div
          className="mt-10"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.4s",
          }}
        >
          <a
            href="#contact"
            className="group inline-flex items-center gap-3 rounded-md bg-accent px-8 py-4 text-sm tracking-[0.1em] uppercase text-accent-foreground font-medium hover:bg-accent/90 transition-all duration-300 shadow-lg"
          >
            <span>Démarrer votre projet</span>
            <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
