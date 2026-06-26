"use client"

import { useEffect, useRef, useState } from "react"
import { ImageReveal } from "@/components/ui/image-reveal"
import { cn } from "@/lib/utils"

export function PortfolioSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const projects = [
    { image: "/images/portfolio-1.png", title: "Maison moderne 3D", category: "Conception 3D", span: "md:col-span-3" },
    { image: "/images/portfolio-2.png", title: "Villa contemporaine", category: "Résidentiel", span: "" },
    { image: "/images/portfolio-3.png", title: "Chantier en cours", category: "Exécution", span: "" },
    { image: "/images/portfolio-4.png", title: "Immeuble résidentiel", category: "Bâtiment collectif", span: "" },
    { image: "/images/portfolio-5.png", title: "Plans architecturaux", category: "Études & plans", span: "md:col-span-3" },
    { image: "/images/portfolio-6.png", title: "Suivi de chantier", category: "Supervision", span: "md:col-span-3" },
  ]

  return (
    <section
      ref={sectionRef}
      id="realisations"
      className="relative py-28 md:py-40 overflow-hidden bg-secondary"
    >
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-20">
        {/* Section Header */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 mb-16 md:mb-24">
          <div className="lg:col-span-2">
            <div
              className="flex items-center gap-4"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateX(0)" : "translateX(-20px)",
                transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground">(03)</span>
              <div className="w-8 h-px bg-accent" />
              <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground">Réalisations</span>
            </div>
          </div>

          <div className="lg:col-span-10">
            <h2
              className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-[1.1] tracking-[-0.01em] text-foreground max-w-4xl text-pretty"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(40px)",
                transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.1s",
              }}
            >
              Nos réalisations qui inspirent confiance et qualité
            </h2>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`group relative overflow-hidden rounded-xl bg-primary shadow-lg ring-1 ring-primary/10 ${project.span}`}
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(40px)",
                transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${0.15 + index * 0.1}s`,
              }}
            >
              <div className={cn(
                "relative w-full overflow-hidden",
                project.span ? "aspect-[4/3] md:aspect-[16/9]" : "aspect-[4/3]"
              )}>
                <div className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out group-hover:scale-105">
                  <ImageReveal
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover object-center scale-[1.02] transition-transform duration-700 ease-out group-hover:scale-110"
                    sizes={project.span ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 100vw, 33vw"}
                    delay={index * 80}
                  />
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/25 to-transparent opacity-75 group-hover:opacity-95 transition-opacity duration-500" />

                {/* Content */}
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="inline-block text-[0.65rem] tracking-[0.2em] uppercase text-accent mb-2">
                    {project.category}
                  </span>
                  <h3 className="font-serif text-2xl md:text-3xl font-light text-white">
                    {project.title}
                  </h3>
                </div>

                {/* Corner accent */}
                <div className="absolute top-5 right-5 h-9 w-9 rounded-full border border-white/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:rotate-45">
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 17L17 7M17 7H8M17 7v9" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Note */}
        <div
          className="mt-14 md:mt-20 text-center"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.6s",
          }}
        >
          <p className="text-sm text-muted-foreground italic max-w-2xl mx-auto leading-relaxed">
            Chaque projet est unique. Nous mettons la même rigueur et le même soin dans toutes
            nos réalisations, de la villa individuelle au bâtiment collectif.
          </p>
        </div>
      </div>
    </section>
  )
}
