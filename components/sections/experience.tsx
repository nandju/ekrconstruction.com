"use client"

import { useEffect, useRef, useState } from "react"

export function WhyChooseSection() {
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

  const reasons = [
    {
      title: "Expertise technique",
      description: "Des solutions adaptées à chaque projet, portées par une équipe d'ingénieurs et de techniciens expérimentés.",
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.4}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M11.5 3l2 4 4 .5-3 3 .7 4.2L11.5 17l-3.7 1.7.7-4.2-3-3 4-.5 2-4z" />
        </svg>
      ),
    },
    {
      title: "Qualité garantie",
      description: "Le respect rigoureux des normes du bâtiment et des meilleures pratiques sur tous nos ouvrages.",
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.4}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />
        </svg>
      ),
    },
    {
      title: "Respect des délais",
      description: "Une organisation efficace et un suivi rigoureux pour livrer vos projets dans les temps convenus.",
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.4}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      title: "Accompagnement complet",
      description: "Un suivi de A à Z, de la conception jusqu'à la livraison finale de votre bâtiment.",
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.4}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m6-1.13a4 4 0 10-4-4 4 4 0 004 4zm6-7a3 3 0 11-2.6 4.5M5 5a3 3 0 102.6 4.5" />
        </svg>
      ),
    },
  ]

  return (
    <section
      ref={sectionRef}
      id="pourquoi"
      className="relative py-28 md:py-40 overflow-hidden"
    >
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Section Label */}
          <div className="lg:col-span-2">
            <div
              className="flex items-center gap-4 lg:sticky lg:top-32"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateX(0)" : "translateX(-20px)",
                transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground">(04)</span>
              <div className="w-8 h-px bg-accent" />
              <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground">Pourquoi nous</span>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-10">
            <div className="mb-14 md:mb-20 max-w-3xl">
              <h2
                className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-[1.1] tracking-[-0.01em] text-foreground mb-6 text-pretty"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? "translateY(0)" : "translateY(40px)",
                  transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.1s",
                }}
              >
                Pourquoi choisir EKR SERVICE ?
              </h2>
              <p
                className="text-lg text-muted-foreground leading-relaxed"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? "translateY(0)" : "translateY(30px)",
                  transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s",
                }}
              >
                Quatre engagements forts qui font de nous un partenaire fiable pour la réussite
                de votre projet de construction.
              </p>
            </div>

            {/* Reasons Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {reasons.map((reason, index) => (
                <div
                  key={reason.title}
                  className="group relative rounded-lg border border-border bg-card p-8 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-500"
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? "translateY(0)" : "translateY(40px)",
                    transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${0.25 + index * 0.1}s`,
                  }}
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary text-primary-foreground group-hover:bg-accent group-hover:text-accent-foreground transition-colors duration-500 mb-6">
                    {reason.icon}
                  </div>
                  <h3 className="font-serif text-2xl font-light text-foreground mb-3">
                    {reason.title}
                  </h3>
                  <p className="text-base leading-relaxed text-muted-foreground">
                    {reason.description}
                  </p>
                  <span className="absolute bottom-0 left-0 h-1 w-0 bg-accent group-hover:w-full transition-all duration-500 rounded-b-lg" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
