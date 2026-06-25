import type { Metadata } from "next"
import { InnerPage } from "@/components/inner-page"

export const metadata: Metadata = {
  title: "Réalisations | Galerie Construction et Génie Civil Abidjan",
  description: "Galerie professionnelle EKR SERVICE CONSTRUCTION : villas, maisons modernes, plans architecturaux, chantiers, génie civil et suivi de travaux en Côte d'Ivoire.",
}

export default function RealisationsPage() {
  return (
    <InnerPage
      eyebrow="Réalisations"
      title="Une galerie pensée pour présenter nos projets avec exigence"
      description="La structure est prête pour accueillir villas, maisons modernes, plans architecturaux, chantiers, génie civil et suivis de travaux."
      image="/images/portfolio-2.png"
      gallery={[
        { title: "Villa contemporaine", category: "Villas", image: "/images/portfolio-2.png", description: "" },
        { title: "Maison moderne 3D", category: "Maisons modernes", image: "/images/portfolio-1.png", description: "" },
        { title: "Plans architecturaux", category: "Plans architecturaux", image: "/images/portfolio-5.png", description: "" },
        { title: "Chantier en cours", category: "Chantiers", image: "/images/portfolio-3.png", description: "" },
        { title: "Immeuble résidentiel", category: "Génie civil", image: "/images/portfolio-4.png", description: "" },
        { title: "Suivi de travaux", category: "Suivi de travaux", image: "/images/portfolio-6.png", description: "" },
      ]}
    />
  )
}
