"use client"

import Link from "next/link"
import {
  ArrowRight,
  Clock,
  Flame,
  Heart,
  Leaf,
  MapPin,
  Quote,
  ShieldCheck,
  UtensilsCrossed,
} from "lucide-react"
import { GALLERY_PHOTOS, OUR_VALUES, RESTAURANT_INFO } from "@/data/menu"
import {
  AR_GALLERY,
  AR_VALUES,
  EN_GALLERY,
  EN_VALUES,
  UI_TEXT,
} from "@/data/translations"
import type { RestaurantValue } from "@/types/menu"
import { useLanguage } from "@/context/LanguageContext"
import { useStorefrontUI } from "@/context/StorefrontUIContext"

function ValueIcon({ icon }: { icon: RestaurantValue["icon"] }) {
  const cls = "w-5 h-5 text-[#F5A623]"
  switch (icon) {
    case "leaf":
      return <Leaf className={cls} />
    case "flame":
      return <Flame className={cls} />
    case "heart":
      return <Heart className={cls} />
    case "shield":
      return <ShieldCheck className={cls} />
  }
}

export function AboutView() {
  const { lang } = useLanguage()
  const { scheduleStatus } = useStorefrontUI()
  const t = UI_TEXT[lang]

  return (
    <>
      {/* 1. Editorial Hero Banner + Overlapping Logo */}
      <section className="bg-[#F7F8FA]">
        <div className="relative w-full h-56 sm:h-72 md:h-80 bg-gradient-to-br from-gray-700 to-gray-900 overflow-hidden">
          <img
            src="/media/interieur.webp"
            alt={`${RESTAURANT_INFO.name} ${RESTAURANT_INFO.city}`}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/15 to-transparent" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-4 -mt-12 sm:-mt-14 pb-4">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white ring-4 ring-white shadow-lg overflow-hidden shrink-0">
              <img
                src={RESTAURANT_INFO.logoImage}
                alt={`Logo ${RESTAURANT_INFO.name}`}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="pt-12 sm:pt-14 min-w-0">
              <p className="text-xs font-bold uppercase tracking-wider text-[#F5A623]">
                {t.about.eyebrow}
              </p>
              <div className="flex flex-wrap items-center gap-2.5 mt-0.5">
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                  {t.about.heroTitle}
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
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-6xl mx-auto w-full px-4 sm:px-6 pt-6 pb-8 space-y-14">
        {/* 2. Story & Atmosphere */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-snug">
              {t.about.storyTitle}
            </h2>
            <p className="text-base font-medium text-gray-700 leading-relaxed">
              {t.about.storyLead}
            </p>
            <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
              {t.about.storyP1}
            </p>
            <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
              {t.about.storyP2}
            </p>

            {/* Founder Quote Card */}
            <blockquote className="mt-5 rounded-2xl bg-white border border-gray-200/80 border-l-4 border-l-[#F5A623] p-5 shadow-xs flex items-start gap-3">
              <Quote className="w-5 h-5 text-[#F5A623] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm sm:text-base font-semibold text-gray-900 italic leading-relaxed">
                  {t.about.quote}
                </p>
                <p className="text-xs text-gray-500 mt-1.5 font-medium">
                  {RESTAURANT_INFO.name}, {RESTAURANT_INFO.city}
                </p>
              </div>
            </blockquote>
          </div>

          {/* Right Visual Collage */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
            <div className="col-span-2 rounded-2xl overflow-hidden bg-white shadow-sm border border-gray-100 aspect-[16/10]">
              <img
                src="/media/cover.webp"
                alt="Cuisine Mima Marrakech"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden bg-white shadow-sm border border-gray-100 aspect-square">
              <img
                src="/media/terrasse.webp"
                alt="Cuisine Mima Terrace"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden bg-white shadow-sm border border-gray-100 aspect-square">
              <img
                src="/media/tajine-poulet-citron.jpg"
                alt="Tajine Poulet Citron Confit"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* 3. Nos Valeurs / Our Values */}
        <section id="nos-valeurs" className="scroll-mt-24">
          <div className="mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-[#F5A623]">
              {t.about.valuesEyebrow}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-1">
              {t.about.valuesTitle}
            </h2>
            <p className="text-sm text-gray-500 mt-1 max-w-2xl">
              {t.about.valuesSub}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {OUR_VALUES.map((val) => {
              const loc =
                lang === "ar"
                  ? AR_VALUES[val.id]
                  : lang === "en"
                    ? EN_VALUES[val.id]
                    : undefined
              return (
                <article
                  key={val.id}
                  className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#F5A623]/12 flex items-center justify-center">
                      <ValueIcon icon={val.icon} />
                    </div>
                    <span className="text-xs font-bold text-gray-300 tabular-nums">
                      {val.number}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-gray-900 leading-snug">
                    {loc?.title ?? val.title}
                  </h3>
                  <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                    {loc?.description ?? val.description}
                  </p>
                </article>
              )
            })}
          </div>
        </section>

        {/* 4. Gallery */}
        <section id="galerie" className="scroll-mt-24">
          <div className="mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-[#F5A623]">
              {t.about.galleryEyebrow}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-1">
              {t.about.galleryTitle}
            </h2>
            <p className="text-sm text-gray-500 mt-1">{t.about.gallerySub}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {GALLERY_PHOTOS.map((photo) => {
              const loc =
                lang === "ar"
                  ? AR_GALLERY[photo.id]
                  : lang === "en"
                    ? EN_GALLERY[photo.id]
                    : undefined
              const title = loc?.title ?? photo.title
              const subtitle = loc?.subtitle ?? photo.subtitle
              return (
                <figure
                  key={photo.id}
                  className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-gray-100/90 transition-shadow"
                >
                  <div className="aspect-[16/11] w-full overflow-hidden bg-gray-100">
                    <img
                      src={photo.src}
                      alt={title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <figcaption className="p-4">
                    <p className="text-sm font-bold text-gray-900 leading-snug">
                      {title}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>
                  </figcaption>
                </figure>
              )
            })}
          </div>
        </section>

        {/* 5. Visit / Order CTA Card */}
        <section className="rounded-2xl bg-white border border-gray-200/80 shadow-sm p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
              {t.about.visitTitle}
            </h2>
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5 text-sm text-gray-600">
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#F5A623] shrink-0" />
                <span>{RESTAURANT_INFO.address}</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#F5A623] shrink-0" />
                <span>{t.about.visitHours}</span>
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#111827] hover:bg-black text-white text-sm font-semibold transition-colors"
            >
              <UtensilsCrossed className="w-4 h-4" />
              <span>{t.home.ctaMenu}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={RESTAURANT_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#EEF0F4] hover:bg-gray-200 text-gray-800 text-sm font-semibold transition-colors"
            >
              <MapPin className="w-4 h-4 text-[#F5A623]" />
              <span>{t.about.openMaps}</span>
            </a>
          </div>
        </section>
      </main>
    </>
  )
}
