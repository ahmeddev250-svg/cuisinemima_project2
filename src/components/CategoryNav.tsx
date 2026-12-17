"use client"

import { useEffect, useRef } from "react"
import type { MenuCategory } from "@/types/menu"
import { UI_TEXT } from "@/data/translations"
import { useLanguage } from "@/context/LanguageContext"

interface CategoryNavProps {
  categories: MenuCategory[]
  activeId: string
  isStuck: boolean
  onSelectCategory: (id: string) => void
}

export function CategoryNav({
  categories,
  activeId,
  isStuck,
  onSelectCategory,
}: CategoryNavProps) {
  const { lang } = useLanguage()
  const t = UI_TEXT[lang]
  const pillRefs = useRef<Record<string, HTMLButtonElement | null>>({})

  useEffect(() => {
    const activeBtn = pillRefs.current[activeId]
    if (activeBtn) {
      activeBtn.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      })
    }
  }, [activeId])

  const pills = [
    { id: "all", name: t.menu.all },
    ...categories.map((c) => ({ id: c.id, name: c.name })),
  ]

  return (
    <nav
      aria-label="Catégories du menu"
      className={`sticky top-[109px] sm:top-16 z-30 bg-[#F7F8FA]/95 backdrop-blur-sm border-b border-gray-200/60 transition-shadow ${
        isStuck ? "shadow-[0_2px_10px_rgba(16,24,40,0.06)]" : ""
      }`}
    >
      <div className="overflow-x-auto scrollbar-hide">
        <div className="max-w-6xl mx-auto flex items-center gap-2 px-4 sm:px-6 py-4 min-w-max">
          {pills.map((pill) => {
            const isActive = activeId === pill.id
            return (
              <button
                key={pill.id}
                ref={(el) => {
                  pillRefs.current[pill.id] = el
                }}
                type="button"
                onClick={() => onSelectCategory(pill.id)}
                className={`shrink-0 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] ${
                  isActive
                    ? "bg-[#111827] text-white"
                    : "bg-[#EEF0F4] text-gray-700 hover:bg-gray-200"
                }`}
              >
                {pill.name}
              </button>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
