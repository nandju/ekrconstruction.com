"use client"

import Link from "next/link"
import Image from "next/image"

export function Footer() {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { label: "Accueil", href: "#accueil" },
    { label: "Services", href: "#services" },
    { label: "Réalisations", href: "#realisations" },
    { label: "Contact", href: "#contact" },
  ]

  return (
    <footer className="relative bg-primary text-primary-foreground py-16 md:py-24">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Logo & Tagline */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="#accueil" className="inline-flex items-center gap-3">
              <span className="relative h-12 w-12 overflow-hidden rounded-md bg-white shrink-0">
                <Image src="/images/logo.jpg" alt="Logo EKR Service Construction" fill className="object-cover" sizes="48px" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-serif text-xl font-semibold tracking-[0.12em] text-white">
                  EKR CONSTRUCTION
                </span>
                <span className="text-xs tracking-[0.3em] uppercase text-accent font-medium">Service</span>
              </span>
            </Link>
            <p className="text-sm text-primary-foreground/70 leading-relaxed max-w-sm">
              EKR SERVICE CONSTRUCTION GÉNIE CIVIL OPTION BÂTIMENT — conception, planification et
              exécution de vos projets de construction avec professionnalisme et expertise.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h4 className="text-xs tracking-[0.2em] uppercase text-primary-foreground/60 mb-6">
              Liens rapides
            </h4>
            <nav className="space-y-4">
              {quickLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="block text-sm text-primary-foreground/80 hover:text-accent transition-colors duration-300"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className="lg:col-span-5">
            <h4 className="text-xs tracking-[0.2em] uppercase text-primary-foreground/60 mb-6">
              Contact
            </h4>
            <div className="space-y-4 text-sm">
              <p className="text-primary-foreground/80">Abidjan, Côte d'Ivoire</p>
              <p>
                <a href="tel:0700025560" className="text-primary-foreground/80 hover:text-accent transition-colors duration-300">
                  07 00 02 55 60
                </a>
              </p>
              <p>
                <a href="mailto:ehuirufin2@gmail.com" className="text-primary-foreground/80 hover:text-accent transition-colors duration-300">
                  ehuirufin2@gmail.com
                </a>
              </p>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 mt-2 rounded-md bg-accent px-5 py-2.5 text-xs tracking-[0.1em] uppercase text-accent-foreground font-medium hover:bg-accent/90 transition-all duration-300"
              >
                Demander un devis
                <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-primary-foreground/15 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-xs text-primary-foreground/60 text-center md:text-left">
            © {currentYear} EKR SERVICE CONSTRUCTION. Tous droits réservés.
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group flex items-center gap-2 text-xs tracking-[0.1em] uppercase text-primary-foreground/60 hover:text-accent transition-colors duration-300"
          >
            <span>Haut de page</span>
            <svg className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  )
}
