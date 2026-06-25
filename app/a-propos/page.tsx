import type { Metadata } from "next"
import { InnerPage } from "@/components/inner-page"

export const metadata: Metadata = {
  title: "À Propos | EKR SERVICE CONSTRUCTION Génie Civil Côte d'Ivoire",
  description: "Découvrez EKR SERVICE CONSTRUCTION GÉNIE CIVIL OPTION BÂTIMENT, entreprise de construction à Abidjan spécialisée en bâtiment, plans 2D/3D, devis et suivi de chantier.",
}

export default function AboutPage() {
  return (
    <InnerPage
      eyebrow="À propos"
      title="EKR SERVICE CONSTRUCTION GENIE CIVIL OPTION BÂTIMENT"
      description="Nous accompagnons particuliers, entreprises et investisseurs dans la conception et la réalisation de leurs projets de construction avec expertise, rigueur et professionnalisme."
      image="/images/about.png"
      stats={[
        { value: "100%", label: "Engagement qualité" },
        { value: "5+", label: "Années d'expérience" },
        { value: "24/7", label: "Accompagnement" },
        { value: "Abidjan", label: "Zone d'intervention" },
      ]}
      sections={[
        { title: "Présentation", description: "EKR SERVICE CONSTRUCTION GÉNIE CIVIL OPTION BÂTIMENT est une entreprise spécialisée dans la conception, l'estimation, le contrôle et l'accompagnement des projets de bâtiment. Notre approche combine expertise technique, écoute client et rigueur opérationnelle.", benefits: ["Étude attentive de chaque besoin", "Solutions adaptées au budget", "Méthodes professionnelles et transparentes"] },
        { title: "Notre Mission", description: "Accompagner les clients dans la réalisation de leurs projets de construction en garantissant qualité, sécurité et respect des délais.", benefits: ["Qualité des ouvrages", "Sécurité sur chantier", "Respect des engagements"] },
        { title: "Notre Vision", description: "Devenir une référence du secteur du bâtiment en Côte d'Ivoire grâce à une expertise fiable, accessible et orientée résultats.", benefits: ["Référence locale", "Innovation continue", "Confiance durable"] },
        { title: "Nos Valeurs", description: "Professionnalisme, transparence, qualité, fiabilité et innovation guident chaque décision technique et chaque accompagnement client.", benefits: ["Professionnalisme", "Transparence", "Qualité", "Fiabilité", "Innovation"] },
        { title: "Pourquoi nous faire confiance", description: "Nous mettons à disposition des clients une méthode claire, des conseils précis et un suivi sérieux pour transformer chaque idée de construction en projet maîtrisé.", benefits: ["Conseils techniques clairs", "Contrôle des coûts", "Suivi personnalisé"] },
      ]}
    />
  )
}
