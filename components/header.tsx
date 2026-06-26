"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { cn } from "@/lib/utils"

const navItems = [
  { label: "Accueil",       href: "/#accueil" },
  { label: "À propos",      href: "/a-propos" },
  { label: "Services",      href: "/services" },
  { label: "Réalisations",  href: "/realisations" },
  { label: "Pourquoi nous", href: "/pourquoi-nous-choisir" },
  { label: "Contact",       href: "/contact" },
]

export function Header() {
  const [isScrolled, setIsScrolled]       = useState(false)
  const [menuOpen,   setMenuOpen]         = useState(false)
  const drawerRef = useRef<HTMLDivElement>(null)

  /* Scroll listener */
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  /* Lock body scroll when drawer is open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [menuOpen])

  /* Close on Escape */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false) }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [])

  return (
    <>
      {/* ─── Header bar ───────────────────────────────────────────────── */}
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          isScrolled
            ? "bg-[#f7f9fb]/95 backdrop-blur-md shadow-sm border-b border-[#d7e0e8]"
            : "bg-transparent"
        )}
      >
        <div className="mx-auto max-w-[1800px] px-5 md:px-10 lg:px-20">
          <div className="flex h-20 items-center justify-between md:h-24">

            {/* Logo */}
            <Link href="/#accueil" className="flex shrink-0 items-center gap-3">
              <span className="relative h-10 w-10 overflow-hidden rounded-md bg-white shadow ring-1 ring-[#d7e0e8] md:h-11 md:w-11">
                <Image
                  src="/images/logo.jpg"
                  alt="Logo EKR Service Construction"
                  fill
                  className="object-cover"
                  sizes="44px"
                  priority
                />
              </span>
              {/* <span className="flex flex-col leading-none">
                <span className={cn(
                  "font-serif text-base font-semibold tracking-[0.12em] transition-colors duration-300 md:text-lg",
                  isScrolled ? "text-[#113756]" : "text-white"
                )}>
                  EKR CONSTRUCTION
                </span>
                <span className="text-[0.6rem] tracking-[0.3em] uppercase text-[#d1b04e] font-medium md:text-[0.65rem]">
                  Service
                </span>
              </span> */}
            </Link>

            {/* Desktop nav */}
            <nav className="hidden items-center gap-8 lg:flex xl:gap-10">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "group relative text-xs tracking-[0.14em] uppercase transition-colors duration-300",
                    isScrolled
                      ? "text-[#0c2233] hover:text-[#113756]"
                      : "text-white/90 hover:text-[#d1b04e]"
                  )}
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#d1b04e] transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </nav>

            {/* Desktop CTA */}
            <Link
              href="/contact"
              className={cn(
                "hidden lg:inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-xs tracking-[0.1em] uppercase font-medium transition-all duration-300 shadow-sm hover:shadow",
                isScrolled
                  ? "bg-[#113756] text-white hover:bg-[#113756]/90"
                  : "bg-[#d1b04e] text-[#113756] hover:bg-[#d1b04e]/90"
              )}
            >
              Demander un devis
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>

            {/* Burger */}
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={menuOpen}
              className="relative flex h-10 w-10 flex-col items-center justify-center gap-[5px] lg:hidden"
            >
              <span className={cn(
                "h-[1.5px] w-6 rounded-full transition-all duration-300",
                isScrolled && !menuOpen ? "bg-[#0c2233]" : "bg-white",
                menuOpen && "translate-y-[3.5px] rotate-45"
              )} />
              <span className={cn(
                "h-[1.5px] w-6 rounded-full transition-all duration-300",
                isScrolled && !menuOpen ? "bg-[#0c2233]" : "bg-white",
                menuOpen && "-translate-y-[3.5px] -rotate-45"
              )} />
            </button>
          </div>
        </div>
      </header>

      {/* ─── Mobile overlay + drawer (HORS du <header>) ──────────────── */}
      {/* Overlay blur */}
      <div
        aria-hidden="true"
        onClick={() => setMenuOpen(false)}
        className={cn(
          "fixed inset-0 z-40 transition-all duration-300 lg:hidden",
          menuOpen
            ? "visible bg-black/40 backdrop-blur-sm"
            : "invisible opacity-0"
        )}
      />

      {/* Drawer */}
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu principal"
        className={cn(
          "fixed right-0 top-0 z-50 flex h-full w-[78vw] max-w-[320px] flex-col",
          "transition-transform duration-300 ease-out lg:hidden",
          menuOpen ? "translate-x-0" : "translate-x-full"
        )}
        style={{ backgroundColor: "#113756" }}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between border-b border-white/10 px-7 py-5">
          <span className="flex flex-col leading-none">
            <span className="font-serif text-sm font-semibold tracking-[0.12em] text-white">
              EKR CONSTRUCTION
            </span>
            <span className="text-[0.6rem] tracking-[0.3em] uppercase text-[#d1b04e] font-medium">
              Service
            </span>
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Fermer le menu"
            className="flex h-9 w-9 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Nav links */}
        <nav className="flex flex-1 flex-col justify-center gap-1 px-6 py-8">
          {navItems.map((item, i) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="group flex items-center justify-between border-b border-white/10 py-4 font-serif text-lg tracking-[0.06em] text-white/90 transition-colors duration-200 hover:text-[#d1b04e]"
              style={{
                opacity:    menuOpen ? 1 : 0,
                transform:  menuOpen ? "translateX(0)" : "translateX(12px)",
                transition: `opacity 0.35s ease ${80 + i * 45}ms, transform 0.35s ease ${80 + i * 45}ms, color 0.2s`,
              }}
            >
              {item.label}
              <svg className="h-4 w-4 opacity-40 transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-100 group-hover:text-[#d1b04e]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div
          className="px-6 pb-10"
          style={{
            opacity:    menuOpen ? 1 : 0,
            transform:  menuOpen ? "translateY(0)" : "translateY(8px)",
            transition: `opacity 0.35s ease ${80 + navItems.length * 45}ms, transform 0.35s ease ${80 + navItems.length * 45}ms`,
          }}
        >
          <Link
            href="/contact"
            onClick={() => setMenuOpen(false)}
            className="flex items-center justify-center rounded-md px-6 py-3.5 text-sm tracking-[0.1em] uppercase font-medium transition-colors duration-200"
            style={{ backgroundColor: "#d1b04e", color: "#113756" }}
          >
            Demander un devis
          </Link>
        </div>
      </div>
    </>
  )
}