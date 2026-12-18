"use client"

import Link from "next/link"
import { ArrowRight, UtensilsCrossed } from "lucide-react"
import {
  MENU_CATEGORIES,
  RESTAURANT_INFO,
  SPECIALTY_HIGHLIGHTS,
} from "@/data/menu"
import {
  AR_SPECIALTIES,
  EN_SPECIALTIES,
  UI_TEXT,
  getLocalizedItem,
} from "@/data/translations"
import { useLanguage } from "@/context/LanguageContext"
import { useStorefrontUI } from "@/context/StorefrontUIContext"
import { DesktopProductCard, MobileProductCard } from "./ProductCard"
import { AtmosphereSection } from "./AtmosphereSection"
import { GoogleReviewsSection } from "./GoogleReviewsSection"

const FEATURED_ITEMS_RAW = MENU_CATEGORIES.flatMap((c) => c.items).filter(
  (item) => item.featured
)

const TOTAL_ITEMS_COUNT = MENU_CATEGORIES.reduce(
  (sum, c) => sum + c.items.length,
  0
)

export function HomeView() {
  const { lang } = useLanguage()
  const { scheduleStatus, openProductModal, quickAdd } = useStorefrontUI()
  const t = UI_TEXT[lang]

  const featuredItems = FEATURED_ITEMS_RAW.map((item) =>
    getLocalizedItem(item, lang)
  )

  return (
    <>
      {/* 1. Mymenu-Style Hero Banner + Overlapping Circular Logo & Intro */}
      <section className="bg-[#F7F8FA]">
        <div className="relative w-full h-56 sm:h-72 md:h-80 bg-gradient-to-br from-gray-700 to-gray-900 overflow-hidden">
          <img
            src={RESTAURANT_INFO.coverImage}
            alt={`${RESTAURANT_INFO.name} ${RESTAURANT_INFO.city}`}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 -mt-12 sm:-mt-14 pb-4">
            <div className="flex items-start gap-4">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white ring-4 ring-white shadow-lg overflow-hidden shrink-0">
                <img
                  src={RESTAURANT_INFO.logoImage}
                  alt={`Logo ${RESTAURANT_INFO.name}`}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="pt-12 sm:pt-14 min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                    {RESTAURANT_INFO.name}
                  </h1>
                  {scheduleStatus.isOpen ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                      {t.status.open}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700 shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                      {t.status.closed}
                    </span>
                  )}
                </div>
                <p className="text-sm sm:text-base text-gray-600 mt-1.5 max-w-xl leading-relaxed">
                  {t.home.intro}
                </p>
              </div>
            </div>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link
                href="/menu"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#111827] hover:bg-black text-white text-sm font-semibold shadow-sm transition-colors"
              >
                <UtensilsCrossed className="w-4 h-4" />
                <span>{t.home.ctaMenu}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/menu#cat-menu-de-la-semaine"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#F5A623] hover:bg-[#e09410] text-white text-sm font-semibold shadow-sm transition-colors"
              >
                <span>{t.home.ctaWeekly}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Sections */}
      <main className="max-w-6xl mx-auto w-full px-4 sm:px-6 pt-6 pb-4 space-y-14">
        {/* 2. Specialties */}
        <section>
          <div className="flex items-end justify-between gap-4 mb-5">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {t.home.specialtiesTitle}
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                {t.home.specialtiesSub}
              </p>
            </div>
            <Link
              href="/menu"
              className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-gray-900 hover:text-[#F5A623] transition-colors shrink-0"
            >
              <span>{t.home.allMenuLink}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SPECIALTY_HIGHLIGHTS.map((spec) => {
              const loc =
                lang === "ar"
                  ? AR_SPECIALTIES[spec.id]
                  : lang === "en"
                    ? EN_SPECIALTIES[spec.id]
                    : undefined
              const title = loc?.title ?? spec.title
              const subtitle = loc?.subtitle ?? spec.subtitle
              const tag = loc?.tag ?? spec.tag

              return (
                <Link
                  key={spec.id}
                  href={`/menu#cat-${spec.categoryId}`}
                  className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-gray-100/90 transition-all flex flex-col"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F7F8FA]">
                    <img
                      src={spec.image}
                      alt={title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-300"
                    />
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-white/95 text-gray-900 text-[11px] font-semibold shadow-xs">
                      {tag}
                    </span>
                  </div>
                  <div className="p-4 flex flex-col flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-gray-900 group-hover:text-black">
                        {title}
                      </h3>
                      <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#F5A623] group-hover:translate-x-0.5 transition-all shrink-0" />
                    </div>
                    <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">
                      {subtitle}
                    </p>
                  </div>
                </Link>
              )
            })}
          </div>
        </section>

        {/* 3. Featured Dishes */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {t.home.featuredTitle}
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                {t.home.featuredSub}
              </p>
            </div>
            <Link
              href="/menu"
              className="inline-flex items-center gap-1.5 self-start sm:self-auto px-4 py-2 rounded-xl bg-white border border-gray-200 hover:border-[#111827] text-xs font-semibold text-gray-900 shadow-xs transition-colors"
            >
              <span>{t.home.seeAllDishes(TOTAL_ITEMS_COUNT)}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredItems.map((item) => (
              <DesktopProductCard
                key={item.id}
                item={item}
                onOpenModal={openProductModal}
                onQuickAdd={quickAdd}
              />
            ))}
          </div>

          <div className="md:hidden flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-hide -mx-4 px-4">
            {featuredItems.map((item) => (
              <MobileProductCard
                key={item.id}
                item={item}
                onOpenModal={openProductModal}
                onQuickAdd={quickAdd}
              />
            ))}
          </div>
        </section>
      </main>

      {/* 4. Atmosphere Marquee */}
      <AtmosphereSection />

      {/* 5. Google Reviews Carousel */}
      <GoogleReviewsSection />

      {/* 6. Bottom CTA Banner */}
      <section className="max-w-6xl mx-auto w-full px-4 sm:px-6 pt-2">
        <div className="rounded-2xl bg-white border border-gray-200/80 shadow-sm p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
              {t.home.ctaBannerTitle}
            </h2>
            <p className="text-sm text-gray-500 mt-1 max-w-xl">
              {t.home.ctaBannerSub}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#111827] hover:bg-black text-white text-sm font-semibold transition-colors"
            >
              <span>{t.home.ctaOrderNow}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/a-propos"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#EEF0F4] hover:bg-gray-200 text-gray-800 text-sm font-semibold transition-colors"
            >
              <span>{t.home.ctaStory}</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
