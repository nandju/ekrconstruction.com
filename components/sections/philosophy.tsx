"use client"

import { useEffect, useRef, useState } from "react"
import { ImageReveal } from "@/components/ui/image-reveal"

export function ServicesSection() {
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

  const services = [
    {
      number: "01",
      title: "Plans de maison 2D & 3D",
      description:
        "Conception architecturale moderne, plans détaillés et visualisations réalistes pour donner vie à votre projet avant même le premier coup de pioche.",
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.4}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 21V7l9-4 9 4v14M3 21h18M9 21v-6h6v6M7 11h.01M12 11h.01M17 11h.01" />
        </svg>
      ),
    },
    {
      number: "02",
      title: "Devis quantitatif & estimatif",
      description:
        "Évaluation précise des coûts de construction pour un meilleur contrôle de votre budget, de l'avant-projet jusqu'à la livraison finale.",
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.4}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6M9 11h6M9 15h3M6 3h12a1 1 0 011 1v16a1 1 0 01-1 1H6a1 1 0 01-1-1V4a1 1 0 011-1z" />
        </svg>
      ),
    },
    {
      number: "03",
      title: "Suivi & supervision de chantier",
      description:
        "Accompagnement rigoureux sur le terrain pour garantir la qualité des ouvrages, la sécurité et le respect des délais à chaque étape.",
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.4}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-5h6v5M12 3v2" />
        </svg>
      ),
    },
    {
      number: "04",
      title: "Conseil en construction",
      description:
        "Un accompagnement personnalisé pour tous vos projets immobiliers : faisabilité, choix techniques et conformité aux normes du bâtiment.",
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.4}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3a6 6 0 00-3.6 10.8c.5.4.8.9.9 1.5l.2 1.2h5l.2-1.2c.1-.6.4-1.1.9-1.5A6 6 0 0012 3zM9.5 20h5M10 22h4" />
        </svg>
      ),
    },
  ]

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative py-28 md:py-40 bg-primary text-primary-foreground overflow-hidden"
    >
      {/* Architectural Background Lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
          <line x1="0" y1="200" x2="1920" y2="400" stroke="currentColor" strokeWidth="1" className="opacity-5" style={{ strokeDasharray: 2000, strokeDashoffset: isVisible ? 0 : 2000, transition: "stroke-dashoffset 2s ease-out" }} />
          <line x1="0" y1="600" x2="1920" y2="300" stroke="currentColor" strokeWidth="1" className="opacity-5" style={{ strokeDasharray: 2000, strokeDashoffset: isVisible ? 0 : 2000, transition: "stroke-dashoffset 2.5s ease-out 0.3s" }} />
          <line x1="0" y1="900" x2="1920" y2="700" stroke="currentColor" strokeWidth="1" className="opacity-5" style={{ strokeDasharray: 2000, strokeDashoffset: isVisible ? 0 : 2000, transition: "stroke-dashoffset 2s ease-out 0.6s" }} />
        </svg>
      </div>

      <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-20 relative">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Section Label */}
          <div className="lg:col-span-2">
            <div
              className="flex items-center gap-4"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateX(0)" : "translateX(-20px)",
                transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              <span className="text-xs tracking-[0.3em] uppercase text-primary-foreground/60">(01)</span>
              <div className="w-8 h-px bg-primary-foreground/30" />
              <span className="text-xs tracking-[0.3em] uppercase text-primary-foreground/60">Services</span>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-10">
            {/* Section Header */}
            <div className="mb-16 md:mb-24">
              <h2
                className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-[1.1] tracking-[-0.01em] max-w-3xl text-pretty"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? "translateY(0)" : "translateY(40px)",
                  transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.1s",
                }}
              >
                Nos services pour donner vie à vos projets de construction
              </h2>
            </div>

            {/* Services Grid */}
            <div className="grid md:grid-cols-2 gap-x-12 gap-y-12">
              {services.map((service, index) => (
                <div
                  key={service.number}
                  className="group rounded-lg border border-primary-foreground/10 bg-primary-foreground/[0.03] p-8 hover:border-accent/40 hover:bg-primary-foreground/[0.06] transition-all duration-500"
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? "translateY(0)" : "translateY(40px)",
                    transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${0.2 + index * 0.1}s`,
                  }}
                >
                  <div className="flex items-start gap-6">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-500">
                      {service.icon}
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs tracking-wider text-accent">{service.number}</span>
                        <h3 className="font-serif text-2xl font-light text-primary-foreground">
                          {service.title}
                        </h3>
                      </div>
                      <p className="text-base leading-relaxed text-primary-foreground/70">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Floating Image */}
        <div
          className="mt-24 md:mt-36 relative"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(60px)",
            transition: "all 1s cubic-bezier(0.16, 1, 0.3, 1) 0.6s",
          }}
        >
          <div className="relative aspect-[21/12] overflow-hidden rounded-lg">
            <ImageReveal
              src="/images/services.png"
              alt="Plans 2D, maquette 3D et outils de conception architecturale EKR"
              className="object-cover"
              sizes="(max-width: 1800px) 100vw, 1800px"
              delay={600}
            />
            <div className="absolute inset-0 bg-primary/20" />
          </div>

          {/* Image Caption */}
          <div className="absolute -bottom-6 right-4 md:right-8 bg-accent px-6 py-4 rounded-md shadow-lg">
            <span className="text-xs tracking-[0.2em] uppercase text-accent-foreground font-medium">
              De la conception à la réalisation
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
