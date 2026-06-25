"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ImageReveal } from "@/components/ui/image-reveal"

type Feature = {
  title: string
  description: string
  image?: string
  benefits?: string[]
  category?: string
}

type InnerPageProps = {
  eyebrow: string
  title: string
  description: string
  image: string
  sections?: Feature[]
  stats?: { value: string; label: string }[]
  gallery?: Feature[]
  contact?: boolean
}

export function InnerPage({ eyebrow, title, description, image, sections = [], stats = [], gallery = [], contact = false }: InnerPageProps) {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <section ref={sectionRef} className="relative min-h-[72vh] flex items-end overflow-hidden bg-primary pt-28">
        <div className="absolute inset-0">
          <ImageReveal src={image} alt={title} priority className="object-cover" sizes="100vw" delay={200} />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/65 to-primary/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/85 via-primary/35 to-transparent" />
        </div>
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute left-[10%] top-0 h-full w-px bg-white/10" />
          <div className="absolute left-[50%] top-0 h-full w-px bg-white/10" />
          <div className="absolute top-[45%] left-0 h-px w-full bg-white/10" />
        </div>
        <div className="relative z-10 max-w-[1800px] mx-auto w-full px-6 md:px-12 lg:px-20 pb-16 md:pb-24">
          <div className="max-w-5xl space-y-8">
            <div className="flex items-center gap-4" style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? "translateY(0)" : "translateY(20px)", transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)" }}>
              <div className="w-12 h-px bg-accent" />
              <span className="text-xs tracking-[0.3em] uppercase text-white/80">{eyebrow}</span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light leading-[0.98] tracking-[-0.02em] text-white text-pretty" style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? "translateY(0)" : "translateY(40px)", transition: "all 1s cubic-bezier(0.16, 1, 0.3, 1) 0.1s" }}>
              {title}
            </h1>
            <p className="max-w-3xl text-lg md:text-xl leading-relaxed text-white/85" style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? "translateY(0)" : "translateY(30px)", transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.25s" }}>
              {description}
            </p>
          </div>
        </div>
      </section>

      {stats.length > 0 && (
        <section className="py-20 md:py-28 bg-secondary">
          <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-20 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-lg border border-border bg-card p-8 shadow-sm">
                <span className="block text-4xl md:text-5xl font-light text-primary">{stat.value}</span>
                <span className="mt-3 block text-xs tracking-[0.16em] uppercase text-muted-foreground">{stat.label}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {sections.length > 0 && (
        <section className="py-28 md:py-40 overflow-hidden">
          <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-20">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
              <div className="lg:col-span-2">
                <div className="flex items-center gap-4 lg:sticky lg:top-32">
                  <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground">EKR</span>
                  <div className="w-8 h-px bg-accent" />
                </div>
              </div>
              <div className="lg:col-span-10 grid md:grid-cols-2 gap-8 md:gap-10">
                {sections.map((item, index) => (
                  <article key={item.title} className="group rounded-lg border border-border bg-card p-8 md:p-10 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-500" style={{ transitionDelay: `${index * 70}ms` }}>
                    {item.image && (
                      <div className="relative mb-8 aspect-[16/10] overflow-hidden rounded-lg">
                        <ImageReveal src={item.image} alt={item.title} className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 45vw" delay={index * 80} />
                      </div>
                    )}
                    <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground group-hover:bg-accent group-hover:text-accent-foreground transition-colors duration-500">{String(index + 1).padStart(2, "0")}</span>
                    <h2 className="font-serif text-3xl font-light text-foreground mb-5">{item.title}</h2>
                    <p className="text-base leading-relaxed text-muted-foreground mb-7">{item.description}</p>
                    {item.benefits && (
                      <ul className="space-y-3 mb-8">
                        {item.benefits.map((benefit) => (
                          <li key={benefit} className="flex gap-3 text-sm text-foreground/80">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    <Link href="/contact" className="inline-flex items-center gap-3 rounded-md bg-primary px-6 py-3 text-sm tracking-[0.1em] uppercase text-primary-foreground hover:bg-primary/90 transition-all duration-300">
                      Demander un devis
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {gallery.length > 0 && (
        <section className="py-28 md:py-40 bg-secondary overflow-hidden">
          <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-20">
            <div className="flex flex-wrap gap-3 mb-12">
              {["Villas", "Maisons modernes", "Plans architecturaux", "Chantiers", "Génie civil", "Suivi de travaux"].map((filter) => (
                <button key={filter} className="rounded-full border border-border bg-card px-5 py-2 text-xs tracking-[0.12em] uppercase text-muted-foreground hover:border-accent hover:text-primary transition-colors duration-300">{filter}</button>
              ))}
            </div>
            <div className="grid md:grid-cols-3 gap-6 md:gap-8">
              {gallery.map((item, index) => (
                <article key={item.title} className="group relative overflow-hidden rounded-lg shadow-md">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <ImageReveal src={item.image || "/placeholder.jpg"} alt={item.title} className="object-cover transition-transform duration-700 group-hover:scale-110" sizes="(max-width: 768px) 100vw, 33vw" delay={index * 80} />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-75 group-hover:opacity-95 transition-opacity duration-500" />
                    <div className="absolute inset-x-0 bottom-0 p-7 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                      <span className="text-[0.65rem] tracking-[0.2em] uppercase text-accent">{item.category}</span>
                      <h2 className="mt-2 font-serif text-2xl md:text-3xl font-light text-white">{item.title}</h2>
                    </div>
                    <div className="absolute top-5 right-5 h-10 w-10 rounded-full border border-white/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110">+</div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {contact && (
        <section className="py-28 md:py-40">
          <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-20 grid lg:grid-cols-2 gap-12 lg:gap-20">
            <div className="space-y-8">
              <h2 className="font-serif text-4xl md:text-6xl font-light text-foreground">Demandez votre devis</h2>
              <p className="text-lg leading-relaxed text-muted-foreground">Contactez EKR SERVICE CONSTRUCTION pour vos plans, devis, suivis de chantier et projets immobiliers à Abidjan.</p>
              <div className="space-y-5">
                <a href="tel:0700025560" className="block rounded-lg border border-border p-6 hover:border-accent transition-colors">07 00 02 55 60</a>
                <a href="mailto:ehuirufin2@gmail.com" className="block rounded-lg border border-border p-6 hover:border-accent transition-colors">ehuirufin2@gmail.com</a>
                <p className="rounded-lg border border-border p-6">Abidjan, Côte d'Ivoire</p>
              </div>
              <div className="rounded-lg bg-secondary p-8 text-primary">
                <span className="text-xs tracking-[0.2em] uppercase text-muted-foreground">Carte de localisation</span>
                <p className="mt-12 font-serif text-3xl font-light">Abidjan</p>
              </div>
            </div>
            <form className="space-y-8 rounded-lg border border-border bg-card p-8 md:p-10 shadow-sm">
              <div className="grid md:grid-cols-2 gap-6">
                <input className="w-full border-0 border-b border-border bg-transparent py-3 outline-none focus:border-accent" placeholder="Nom complet" required />
                <input className="w-full border-0 border-b border-border bg-transparent py-3 outline-none focus:border-accent" placeholder="Téléphone" required />
              </div>
              <input className="w-full border-0 border-b border-border bg-transparent py-3 outline-none focus:border-accent" placeholder="Email" required />
              <select className="w-full border-0 border-b border-border bg-transparent py-3 outline-none focus:border-accent" required>
                <option>Plans 2D & 3D</option>
                <option>Devis quantitatif et estimatif</option>
                <option>Contrôle et suivi des travaux</option>
                <option>Gestion de projet</option>
              </select>
              <textarea className="w-full border-0 border-b border-border bg-transparent py-3 outline-none focus:border-accent resize-none" rows={5} placeholder="Décrivez votre projet" required />
              <button className="w-full rounded-md bg-primary px-8 py-4 text-sm tracking-[0.15em] uppercase text-primary-foreground hover:bg-primary/90 transition-colors">Envoyer la demande</button>
            </form>
          </div>
        </section>
      )}
      <Footer />
    </main>
  )
}
