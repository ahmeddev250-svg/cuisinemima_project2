import type { Metadata } from "next"
import { AboutView } from "@/components/AboutView"
import { RESTAURANT_INFO } from "@/data/menu"

export const metadata: Metadata = {
  title: `À propos & Nos valeurs | ${RESTAURANT_INFO.name} · ${RESTAURANT_INFO.city}`,
  description:
    "Découvrez l'histoire, l'atmosphère, nos valeurs et la galerie photo de Cuisine Mima à Marrakech : produits frais du marché, cuisson en terre cuite et hospitalité familiale.",
}

export default function AboutPage() {
  return <AboutView />
}
