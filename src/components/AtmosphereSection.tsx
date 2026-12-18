"use client"

import { Instagram, Wifi } from "lucide-react"
import { ATMOSPHERE_REELS, RESTAURANT_INFO } from "@/data/menu"
import { AR_REELS, EN_REELS, UI_TEXT } from "@/data/translations"
import type { AtmosphereReel } from "@/types/menu"
import { useLanguage } from "@/context/LanguageContext"

function PhoneReelFrame({ reel }: { reel: AtmosphereReel }) {
  return (
    <div className="relative shrink-0 w-[205px] sm:w-[225px] md:w-[240px] rounded-[2.45rem] p-[7px] bg-[#111827] shadow-[0_14px_34px_rgba(17,24,39,0.16)] ring-1 ring-black/10 select-none pointer-events-none">
      <span
        aria-hidden="true"
        className="absolute -left-[2.5px] top-20 w-[2.5px] h-7 rounded-l bg-[#1f2937]"
      />
      <span
        aria-hidden="true"
        className="absolute -left-[2.5px] top-30 w-[2.5px] h-11 rounded-l bg-[#1f2937]"
      />
      <span
        aria-hidden="true"
        className="absolute -right-[2.5px] top-24 w-[2.5px] h-14 rounded-r bg-[#1f2937]"
      />

      <div className="relative aspect-[9/19] w-full rounded-[2rem] overflow-hidden bg-[#0b0d12]">
        <video
          src={reel.videoSrc}
          poster={reel.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-x-0 top-0 z-10 px-4 pt-2.5 pb-6 bg-gradient-to-b from-black/70 via-black/30 to-transparent">
          <div className="flex items-center justify-between text-[10px] font-semibold text-white/95">
            <span>19:15</span>
            <span
              aria-hidden="true"
              className="w-[62px] h-[16px] rounded-full bg-black shadow-inner border border-white/5"
            />
            <span className="inline-flex items-center gap-1">
              <Wifi className="w-3 h-3" />
              <span className="inline-block w-4 h-2 rounded-[2px] border border-white/80 p-[1px]">
                <span className="block w-full h-full bg-white rounded-[1px]" />
              </span>
            </span>
          </div>

          <div className="mt-2.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 min-w-0">
              <img
                src={RESTAURANT_INFO.logoImage}
                alt={RESTAURANT_INFO.name}
                className="w-6 h-6 rounded-full object-cover ring-1 ring-white/80 bg-white shrink-0"
              />
              <span className="text-[11px] font-semibold text-white truncate drop-shadow-xs">
                cuisinemima.ma
              </span>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-black/45 backdrop-blur-xs text-[10px] font-medium text-white shrink-0">
              {reel.tag}
            </span>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-3.5 pt-12 pb-2.5">
          <p className="text-[13px] font-bold text-white leading-snug line-clamp-1">
            {reel.title}
          </p>
          <p className="text-[11px] text-gray-200/90 mt-0.5 line-clamp-2 leading-snug">
            {reel.caption}
          </p>
          <div className="mt-3 flex justify-center">
            <span
              aria-hidden="true"
              className="w-20 h-1 rounded-full bg-white/75"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export function AtmosphereSection() {
  const { lang } = useLanguage()
  const t = UI_TEXT[lang]

  const reels = ATMOSPHERE_REELS.map((reel) => {
    if (lang === "fr") return reel
    const loc = lang === "ar" ? AR_REELS[reel.id] : EN_REELS[reel.id]
    return loc ? { ...reel, ...loc } : reel
  })

  return (
    <section id="cat-notre-atmosphere" className="scroll-mt-24 pt-10 pb-2">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-7 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            {t.atmosphere.title}
          </h2>
          <p className="text-sm text-gray-500 mt-1">{t.atmosphere.subtitle}</p>
        </div>

        <a
          href={RESTAURANT_INFO.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 self-start sm:self-auto px-4 py-2 rounded-xl bg-white border border-gray-200 hover:border-[#F5A623] text-xs font-semibold text-gray-800 shadow-xs transition-colors"
        >
          <Instagram className="w-4 h-4 text-[#F5A623]" />
          <span>@cuisinemima.ma</span>
        </a>
      </div>

      <div dir="ltr" className="relative w-full overflow-hidden py-3">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 z-20 bg-gradient-to-r from-[#F7F8FA] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 z-20 bg-gradient-to-l from-[#F7F8FA] to-transparent"
        />

        <div className="animate-atmosphere-marquee">
          <div className="flex items-center gap-5 sm:gap-6 pr-5 sm:pr-6">
            {reels.map((reel) => (
              <PhoneReelFrame key={`track1-${reel.id}`} reel={reel} />
            ))}
          </div>

          <div
            aria-hidden="true"
            className="flex items-center gap-5 sm:gap-6 pr-5 sm:pr-6"
          >
            {reels.map((reel) => (
              <PhoneReelFrame key={`track2-${reel.id}`} reel={reel} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
