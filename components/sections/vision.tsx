"use client"

import { useEffect, useRef, useState } from "react"
import { ImageReveal } from "@/components/ui/image-reveal"

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const stats = [
    { value: "100+", label: "Projets réalisés" },
    { value: "5+", label: "Ans d'expérience" },
    { value: "100%", label: "Clients satisfaits" },
    { value: "24/7", label: "Accompagnement" },
  ]

  return (
    <section
      ref={sectionRef}
      id="a-propos"
      className="relative py-28 md:py-40 overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 pointer-events-none">
        <svg className="absolute top-0 left-0 w-full h-full opacity-[0.03]" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div
            className="lg:col-span-5"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateY(0)" : "translateY(40px)",
              transition: "all 1s cubic-bezier(0.16, 1, 0.3, 1) 0.1s",
            }}
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg shadow-xl">
              <ImageReveal
                src="/images/about.png"
                alt="Ingénieurs EKR étudiant les plans sur un chantier de construction"
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
                delay={200}
              />
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-7">
            <div className="space-y-8">
              <div
                className="flex items-center gap-4"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? "translateX(0)" : "translateX(-20px)",
                  transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
                }}
              >
                <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground">(02)</span>
                <div className="w-8 h-px bg-accent" />
                <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground">Qui sommes-nous ?</span>
              </div>

              <h2
                className="font-serif text-3xl sm:text-4xl md:text-5xl font-light leading-[1.1] tracking-[-0.01em] text-foreground text-pretty"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? "translateY(0)" : "translateY(40px)",
                  transition: "all 1s cubic-bezier(0.16, 1, 0.3, 1) 0.1s",
                }}
              >
                Votre partenaire de confiance en génie civil &amp; bâtiment
              </h2>

              <div
                className="space-y-5"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? "translateY(0)" : "translateY(40px)",
                  transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.3s",
                }}
              >
                <p className="text-lg leading-relaxed text-foreground/80">
                  EKR SERVICE CONSTRUCTION GÉNIE CIVIL OPTION BÂTIMENT accompagne les
                  particuliers, les entreprises et les investisseurs dans la réalisation de
                  leurs projets de construction.
                </p>
                <p className="text-lg leading-relaxed text-foreground/80">
                  Notre équipe met son expertise au service de la qualité, de la sécurité et du
                  respect des normes du bâtiment, de la première esquisse à la livraison finale.
                </p>
              </div>

              {/* Stats */}
              <div
                className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 pt-8 border-t border-border"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? "translateY(0)" : "translateY(30px)",
                  transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.5s",
                }}
              >
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <span className="block text-3xl md:text-4xl font-light text-primary">
                      {stat.value}
                    </span>
                    <p className="mt-1 text-xs tracking-[0.12em] uppercase text-muted-foreground">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
