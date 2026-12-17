import type { Metadata } from "next"
import { MenuView } from "@/components/MenuView"
import { RESTAURANT_INFO } from "@/data/menu"

export const metadata: Metadata = {
  title: `Menu | ${RESTAURANT_INFO.name} · ${RESTAURANT_INFO.city}`,
  description:
    "Consultez la carte complète de Cuisine Mima : menu de la semaine École Elaraki, tajines, couscous royal, salades marocaines, grillades, desserts maison et boissons.",
}

export default function MenuPage() {
  return <MenuView />
}
