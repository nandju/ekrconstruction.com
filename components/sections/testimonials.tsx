"use client"

import { useEffect, useRef, useState } from "react"

export function TestimonialsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.15 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const testimonials = [
    {
      quote:
        "Grâce à EKR SERVICE, notre projet de construction a été réalisé dans les délais et avec une qualité excellente. Une équipe à l'écoute et professionnelle.",
      name: "Koffi A.",
      role: "Particulier — Villa familiale",
    },
    {
      quote:
        "Un accompagnement sérieux de la conception au suivi de chantier. Les plans 3D nous ont permis de visualiser notre maison avant les travaux.",
      name: "Aminata D.",
      role: "Investisseur immobilier",
    },
    {
      quote:
        "Le devis quantitatif était précis et nous a évité de mauvaises surprises sur le budget. Je recommande EKR SERVICE pour leur transparence.",
      name: "Jean-Marc T.",
      role: "Promoteur — Immeuble R+3",
    },
  ]

  return (
    <section
      ref={sectionRef}
      className="relative py-28 md:py-40 overflow-hidden bg-secondary"
    >
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-20">
        {/* Header */}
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
              <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground">(05)</span>
              <div className="w-8 h-px bg-accent" />
              <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground">Témoignages</span>
            </div>
          </div>
          <div className="lg:col-span-10">
            <h2
              className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-[1.1] tracking-[-0.01em] text-foreground max-w-3xl text-pretty"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(40px)",
                transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.1s",
              }}
            >
              Ils nous ont fait confiance
            </h2>
          </div>
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, index) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-lg border border-border bg-card p-8 shadow-sm"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(40px)",
                transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${0.2 + index * 0.12}s`,
              }}
            >
              {/* Quote mark */}
              <span className="font-serif text-6xl leading-none text-accent/40 mb-4" aria-hidden="true">
                &ldquo;
              </span>
              <blockquote className="flex-1 text-base leading-relaxed text-foreground/85">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 pt-6 border-t border-border flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-medium">
                  {t.name.charAt(0)}
                </span>
                <span>
                  <span className="block text-sm font-medium text-foreground">{t.name}</span>
                  <span className="block text-xs tracking-[0.1em] uppercase text-muted-foreground">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
