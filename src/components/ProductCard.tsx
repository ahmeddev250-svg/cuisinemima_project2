"use client"

import { useRef } from "react"
import { Plus } from "lucide-react"
import type { MenuItem } from "@/types/menu"
import { formatPrice } from "@/data/menu"
import { UI_TEXT } from "@/data/translations"
import { useLanguage } from "@/context/LanguageContext"
import { AnimatedAddToCartButton } from "./AnimatedAddToCartButton"

interface ProductCardProps {
  item: MenuItem
  onOpenModal: (item: MenuItem) => void
  onQuickAdd: (item: MenuItem, sourceRect?: DOMRect | null) => void
}

export function DesktopProductCard({
  item,
  onOpenModal,
  onQuickAdd,
}: ProductCardProps) {
  const { lang } = useLanguage()
  const t = UI_TEXT[lang]
  const imgRef = useRef<HTMLImageElement | null>(null)

  const handleAddClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (item.optionGroups && item.optionGroups.length > 0) {
      onOpenModal(item)
    } else {
      const rect =
        imgRef.current?.getBoundingClientRect() ??
        (e.currentTarget as HTMLElement).getBoundingClientRect()
      onQuickAdd(item, rect)
    }
  }

  return (
    <article
      onClick={() => onOpenModal(item)}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col scroll-mt-28 cursor-pointer border border-gray-100/80"
    >
      <div className="relative aspect-square w-full overflow-hidden bg-[#F7F8FA]">
        <img
          ref={imgRef}
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
        />
        {item.badge && (
          <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/95 text-gray-900 shadow-xs backdrop-blur-xs">
            {item.badge}
          </span>
        )}
      </div>

      <div className="p-4 flex flex-col flex-1">
        <p className="font-bold text-base text-gray-900 leading-tight">
          {item.name}
        </p>

        {item.description ? (
          <p className="text-sm text-gray-500 leading-relaxed line-clamp-2 mt-1.5 mb-3">
            {item.description}
          </p>
        ) : (
          <div className="mb-3" />
        )}

        <div className="mt-auto pt-3 border-t border-gray-100">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-900">
              {t.menu.priceLabel}
            </span>
            <span className="text-sm font-bold text-gray-900">
              {item.priceLabel ?? formatPrice(item.price)}
            </span>
          </div>

          <div className="mt-3">
            <AnimatedAddToCartButton
              label={t.menu.addToCart}
              animateOnClick={!(item.optionGroups && item.optionGroups.length > 0)}
              onTrigger={handleAddClick}
              className="text-sm font-semibold rounded-xl py-2.5 px-3"
              restCartLeft="20%"
            />
          </div>
        </div>
      </div>
    </article>
  )
}

export function MobileProductCard({
  item,
  onOpenModal,
  onQuickAdd,
}: ProductCardProps) {
  const imgRef = useRef<HTMLImageElement | null>(null)

  const handlePlusClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (item.optionGroups && item.optionGroups.length > 0) {
      onOpenModal(item)
    } else {
      const rect =
        imgRef.current?.getBoundingClientRect() ??
        (e.currentTarget as HTMLElement).getBoundingClientRect()
      onQuickAdd(item, rect)
    }
  }

  return (
    <article
      onClick={() => onOpenModal(item)}
      className="snap-start shrink-0 w-36 sm:w-44 bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100/80 flex flex-col cursor-pointer"
    >
      <div className="relative aspect-square w-full overflow-hidden bg-[#F7F8FA]">
        <img
          ref={imgRef}
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="w-full h-full object-cover"
        />
        <button
          type="button"
          aria-label={`Ajouter ${item.name}`}
          onClick={handlePlusClick}
          className="absolute bottom-2 right-2 w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center text-gray-900 hover:bg-gray-50 active:scale-95 transition-transform cursor-pointer"
        >
          <Plus className="w-5 h-5 stroke-[2.25]" />
        </button>
      </div>

      <div className="p-3 flex flex-col flex-1 justify-between gap-1.5">
        <p className="font-bold text-sm text-gray-900 leading-tight line-clamp-2 min-h-[2.5rem]">
          {item.name}
        </p>
        <span className="text-base font-bold text-gray-900">
          {item.priceLabel ?? formatPrice(item.price)}
        </span>
      </div>
    </article>
  )
}
