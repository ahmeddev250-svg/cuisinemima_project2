"use client"

import type { MenuCategory, MenuItem } from "@/types/menu"
import { DesktopProductCard, MobileProductCard } from "./ProductCard"

interface MenuSectionProps {
  category: MenuCategory
  onOpenModal: (item: MenuItem) => void
  onQuickAdd: (item: MenuItem, sourceRect?: DOMRect | null) => void
}

export function MenuSection({
  category,
  onOpenModal,
  onQuickAdd,
}: MenuSectionProps) {
  return (
    <section id={`cat-${category.id}`} className="scroll-mt-44 sm:scroll-mt-36">
      <div className="mb-5">
        <h2 className="text-2xl font-bold text-gray-900">{category.name}</h2>
        {category.subtitle && (
          <p className="text-sm text-gray-500 mt-1">{category.subtitle}</p>
        )}
      </div>

      {/* Desktop Grid (3 columns md, 4 columns lg) */}
      <div className="hidden md:grid grid-cols-3 lg:grid-cols-4 gap-5">
        {category.items.map((item) => (
          <DesktopProductCard
            key={item.id}
            item={item}
            onOpenModal={onOpenModal}
            onQuickAdd={onQuickAdd}
          />
        ))}
      </div>

      {/* Mobile Horizontal Snap Carousel */}
      <div className="md:hidden flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-hide -mx-4 px-4">
        {category.items.map((item) => (
          <MobileProductCard
            key={item.id}
            item={item}
            onOpenModal={onOpenModal}
            onQuickAdd={onQuickAdd}
          />
        ))}
      </div>
    </section>
  )
}
