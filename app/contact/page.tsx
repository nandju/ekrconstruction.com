import type { Metadata } from "next"
import { InnerPage } from "@/components/inner-page"

export const metadata: Metadata = {
  title: "Contact | Demande de Devis Construction Abidjan",
  description: "Contactez EKR SERVICE CONSTRUCTION à Abidjan : téléphone 0700025560, email ehuirufin2@gmail.com. Demande de devis construction, plans 2D/3D et suivi de chantier.",
}

export default function ContactPage() {
  return (
    <InnerPage
      eyebrow="Contact"
      title="Parlons de votre projet de construction à Abidjan"
      description="Demandez un devis, un plan de maison, un accompagnement technique ou un suivi de chantier auprès de EKR SERVICE CONSTRUCTION."
      image="/images/hero.png"
      contact
    />
  )
}
