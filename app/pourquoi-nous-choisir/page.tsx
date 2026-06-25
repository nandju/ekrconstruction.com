import type { Metadata } from "next"
import { InnerPage } from "@/components/inner-page"

export const metadata: Metadata = {
  title: "Pourquoi Nous Choisir | Entreprise de Construction Abidjan",
  description: "Découvrez les avantages EKR SERVICE CONSTRUCTION : expertise technique, respect des normes, contrôle qualité, délais, accompagnement personnalisé et satisfaction client.",
}

export default function WhyChoosePage() {
  return (
    <InnerPage
      eyebrow="Pourquoi nous choisir"
      title="Des garanties solides pour construire en toute confiance"
      description="Notre différence repose sur une méthode claire, une présence technique rigoureuse et une relation client transparente."
      image="/images/hero.png"
      stats={[
        { value: "100%", label: "Contrôle qualité" },
        { value: "5+", label: "Domaines maîtrisés" },
        { value: "24/7", label: "Écoute client" },
        { value: "0", label: "Compromis sur la sécurité" },
      ]}
      sections={[
        { title: "Expertise technique", description: "Une compréhension précise des contraintes de bâtiment, de plans, de chantier et de gestion de projet.", benefits: ["Analyse technique", "Solutions adaptées", "Conseils fiables"] },
        { title: "Respect des normes", description: "Chaque projet est accompagné avec une attention particulière portée à la conformité, à la sécurité et aux bonnes pratiques du BTP.", benefits: ["Sécurité renforcée", "Qualité durable", "Meilleure conformité"] },
        { title: "Contrôle qualité", description: "Nous suivons les étapes essentielles pour limiter les erreurs, vérifier les ouvrages et maintenir un niveau d'exécution professionnel.", benefits: ["Vérification régulière", "Suivi méthodique", "Réduction des risques"] },
        { title: "Respect des délais", description: "Une planification claire et un suivi rigoureux permettent de mieux contrôler l'avancement et les priorités du chantier.", benefits: ["Étapes suivies", "Organisation structurée", "Meilleure anticipation"] },
        { title: "Accompagnement personnalisé", description: "Chaque client bénéficie de conseils adaptés à son projet, son budget, son terrain et ses objectifs immobiliers.", benefits: ["Écoute active", "Conseil sur mesure", "Communication claire"] },
        { title: "Satisfaction client", description: "Nous construisons une relation de confiance fondée sur la transparence, la fiabilité et le professionnalisme.", benefits: ["Relation durable", "Décisions éclairées", "Résultats maîtrisés"] },
      ]}
    />
  )
}
