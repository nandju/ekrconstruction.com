import type { Metadata } from "next"
import { InnerPage } from "@/components/inner-page"

export const metadata: Metadata = {
  title: "Services | Plans 2D 3D, Devis et Suivi de Chantier Abidjan",
  description: "Services EKR SERVICE CONSTRUCTION : plans de maison 2D et 3D, devis quantitatif et estimatif, contrôle de travaux, assistance technique et gestion de projet à Abidjan.",
}

export default function ServicesPage() {
  return (
    <InnerPage
      eyebrow="Services"
      title="Des prestations complètes pour vos projets de construction"
      description="De la conception des plans à la livraison, EKR SERVICE vous accompagne avec méthode, précision et transparence."
      image="/images/services.png"
      sections={[
        { title: "Plans de Maison 2D & 3D", image: "/images/portfolio-1.png", description: "Conception de plans architecturaux lisibles, fonctionnels et adaptés à votre terrain, avec visualisations 3D pour mieux vous projeter avant les travaux.", benefits: ["Projection claire du futur bâtiment", "Optimisation des espaces", "Base technique fiable pour le chantier"] },
        { title: "Devis Quantitatif et Estimatif", image: "/images/portfolio-5.png", description: "Évaluation détaillée des quantités, matériaux et coûts afin de maîtriser votre budget et d'éviter les mauvaises surprises.", benefits: ["Budget mieux contrôlé", "Décisions facilitées", "Transparence sur les coûts"] },
        { title: "Contrôle et Suivi des Travaux", image: "/images/portfolio-6.png", description: "Supervision régulière du chantier pour contrôler la qualité d'exécution, le respect des normes, la sécurité et l'avancement des travaux.", benefits: ["Qualité vérifiée", "Délais suivis", "Réduction des erreurs de chantier"] },
        { title: "Assistance Technique", image: "/images/portfolio-3.png", description: "Conseils et accompagnement pour vos choix techniques, vos priorités de construction et la conformité de votre projet.", benefits: ["Choix techniques sécurisés", "Conseils professionnels", "Meilleure anticipation des contraintes"] },
        { title: "Gestion de Projet", image: "/images/portfolio-4.png", description: "Suivi complet de la conception à la livraison avec coordination, planification et contrôle des étapes clés du projet.", benefits: ["Projet mieux organisé", "Interlocuteur de confiance", "Livraison mieux maîtrisée"] },
      ]}
    />
  )
}
