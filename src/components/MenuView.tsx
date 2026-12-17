"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { MENU_CATEGORIES } from "@/data/menu"
import { UI_TEXT, getLocalizedCategory } from "@/data/translations"
import { useLanguage } from "@/context/LanguageContext"
import { useStorefrontUI } from "@/context/StorefrontUIContext"
import { CategoryNav } from "./CategoryNav"
import { MenuSection } from "./MenuSection"

const TOTAL_ITEMS = MENU_CATEGORIES.reduce((sum, c) => sum + c.items.length, 0)

export function MenuView() {
  const { lang } = useLanguage()
  const { scheduleStatus, openProductModal, quickAdd } = useStorefrontUI()
  const t = UI_TEXT[lang]

  const localizedCategories = MENU_CATEGORIES.map((c) =>
    getLocalizedCategory(c, lang)
  )

  const [activeCategory, setActiveCategory] = useState<string>("all")
  const [isNavStuck, setIsNavStuck] = useState(false)
  const isManualScrollingRef = useRef(false)

  useEffect(() => {
    const sectionIds = MENU_CATEGORIES.map((c) => c.id)

    const handleScroll = () => {
      const y = window.scrollY
      setIsNavStuck(y > 120)

      if (isManualScrollingRef.current) return

      if (y < 140) {
        setActiveCategory("all")
        return
      }

      const offset = 200
      let current = sectionIds[0]
      for (const id of sectionIds) {
        const el = document.getElementById(`cat-${id}`)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= offset) {
          current = id
        }
      }
      setActiveCategory(current)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleSelectCategory = useCallback((id: string) => {
    setActiveCategory(id)
    isManualScrollingRef.current = true

    if (id === "all") {
      window.scrollTo({ top: 0, behavior: "smooth" })
    } else {
      const el = document.getElementById(`cat-${id}`)
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    }

    setTimeout(() => {
      isManualScrollingRef.current = false
    }, 700)
  }, [])

  return (
    <>
      {/* Compact Menu Page Header */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                {t.menu.title}
              </h1>
              {scheduleStatus.isOpen ? (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                  {t.status.open}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  {t.status.closed}
                </span>
              )}
            </div>
            <p className="text-sm text-gray-500 mt-1">
              {t.menu.subtitle(MENU_CATEGORIES.length, TOTAL_ITEMS)}
            </p>
          </div>
        </div>
      </header>

      {/* Sticky Category Filter Bar */}
      <CategoryNav
        categories={localizedCategories}
        activeId={activeCategory}
        isStuck={isNavStuck}
        onSelectCategory={handleSelectCategory}
      />

      {/* Full Menu Sections */}
      <main className="max-w-6xl mx-auto w-full px-4 sm:px-6 pt-6 pb-8 space-y-12 flex-1">
        {localizedCategories.map((category) => (
          <MenuSection
            key={category.id}
            category={category}
            onOpenModal={openProductModal}
            onQuickAdd={quickAdd}
          />
        ))}
      </main>
    </>
  )
}
