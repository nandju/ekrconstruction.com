"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { cn } from "@/lib/utils"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [isMobileMenuOpen])

  const navItems = [
    { label: "Accueil",      href: "/#accueil" },
    { label: "À propos",     href: "/a-propos" },
    { label: "Services",     href: "/services" },
    { label: "Réalisations", href: "/realisations" },
    { label: "Pourquoi nous",href: "/pourquoi-nous-choisir" },
    { label: "Contact",      href: "/contact" },
  ]

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-transparent"
      )}
    >
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="flex items-center justify-between h-20 md:h-24">

          {/* Logo */}
          <Link href="/#accueil" className="flex items-center gap-3 shrink-0">
            <span className="relative h-11 w-11 md:h-12 md:w-12 overflow-hidden rounded-md bg-white shadow-sm ring-1 ring-border">
              <Image
                src="/images/logo.jpg"
                alt="Logo EKR Service Construction"
                fill
                className="object-cover"
                sizes="48px"
                priority
              />
            </span>
            <span className="flex flex-col leading-none lg:hidden">
              <span
                className={cn(
                  "font-serif text-lg md:text-xl font-semibold tracking-[0.12em] transition-colors duration-300",
                  isScrolled ? "text-primary" : "text-white"
                )}
              >
                EKR CONSTRUCTION
              </span>
              <span className="text-[0.6rem] md:text-xs tracking-[0.3em] uppercase text-accent font-medium">
                Service
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-9 xl:gap-11">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "relative group text-sm tracking-[0.12em] uppercase transition-colors duration-300",
                  isScrolled
                    ? "text-foreground hover:text-primary"
                    : "text-white hover:text-accent"
                )}
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* CTA Button — desktop */}
          <div className="hidden lg:block">
            <Link
              href="/contact"
              className={cn(
                "inline-flex items-center gap-2 rounded-md px-6 py-3 text-sm tracking-[0.1em] uppercase transition-all duration-300 shadow-sm hover:shadow-md",
                isScrolled
                  ? "bg-primary text-primary-foreground hover:bg-primary/90"
                  : "bg-accent text-primary hover:bg-accent/90"
              )}
            >
              <span>Demander un devis</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          {/* Burger — mobile */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
            aria-label={isMobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          >
            <span
              className={cn(
                "w-6 h-px transition-all duration-300",
                isScrolled ? "bg-foreground" : "bg-white",
                isMobileMenuOpen && "rotate-45 translate-y-[5px]"
              )}
            />
            <span
              className={cn(
                "w-6 h-px transition-all duration-300",
                isScrolled ? "bg-foreground" : "bg-white",
                isMobileMenuOpen && "-rotate-45 -translate-y-[4px]"
              )}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu — plein écran, slide depuis la droite */}
      <div
        className={cn(
          "lg:hidden fixed inset-x-0 top-20 md:top-24 bottom-0 z-40 transition-all duration-400",
          isMobileMenuOpen ? "visible" : "invisible"
        )}
      >
        {/* Fond semi-transparent cliquable pour fermer */}
        <div
          className={cn(
            "absolute inset-0 bg-primary/60 backdrop-blur-sm transition-opacity duration-400",
            isMobileMenuOpen ? "opacity-100" : "opacity-0"
          )}
          onClick={() => setIsMobileMenuOpen(false)}
        />

        {/* Drawer */}
        <aside
          className={cn(
            "absolute right-0 top-0 h-full w-[80vw] max-w-xs bg-primary flex flex-col justify-center px-8 py-10 gap-2 shadow-2xl transition-transform duration-400 ease-out",
            isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
          )}
        >
          {navItems.map((item, i) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="border-b border-white/15 py-4 font-serif text-xl tracking-[0.08em] text-white hover:text-accent transition-colors duration-200"
              style={{
                opacity: isMobileMenuOpen ? 1 : 0,
                transform: isMobileMenuOpen ? "translateX(0)" : "translateX(16px)",
                transition: `opacity 0.4s ease ${i * 40}ms, transform 0.4s ease ${i * 40}ms`,
              }}
            >
              {item.label}
            </Link>
          ))}

          <Link
            href="/contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="mt-8 rounded-md px-6 py-4 text-sm tracking-[0.1em] uppercase text-center text-primary bg-accent hover:bg-accent/90 transition-colors duration-200"
            style={{
              opacity: isMobileMenuOpen ? 1 : 0,
              transform: isMobileMenuOpen ? "translateX(0)" : "translateX(16px)",
              transition: `opacity 0.4s ease ${navItems.length * 40}ms, transform 0.4s ease ${navItems.length * 40}ms`,
            }}
          >
            Demander un devis
          </Link>
        </aside>
      </div>
    </header>
  )
}