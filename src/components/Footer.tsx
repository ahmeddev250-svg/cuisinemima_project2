"use client"

import { Clock, Instagram, MapPin, Phone } from "lucide-react"
import { OPENING_HOURS, RESTAURANT_INFO } from "@/data/menu"
import { UI_TEXT } from "@/data/translations"
import { useLanguage } from "@/context/LanguageContext"

interface FooterProps {
  isOpen: boolean
  todayDayIndex: number
}

function WhatsAppOutlineIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <path d="M9.5 9.5c.3 1.4 1.6 3.1 3.2 4 .5.3 1 .2 1.4-.1l.6-.5c.3-.2.7-.2 1 0l1.1.7c.3.2.4.7.2 1-.5.9-1.5 1.4-2.5 1.2-2.6-.5-5.3-3.1-5.8-5.7-.2-1 .3-2 1.2-2.5.3-.2.8-.1 1 .2l.7 1.1c.2.3.2.7 0 1l-.5.6c-.2.2-.4.6-.2 1z" />
    </svg>
  )
}

export function Footer({ isOpen, todayDayIndex }: FooterProps) {
  const { lang } = useLanguage()
  const t = UI_TEXT[lang]

  return (
    <footer className="relative mt-16 bg-[#12151F] text-gray-300 pb-20 overflow-hidden">
      {/* Subtle Topographic Contour Pattern */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 420"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.045]"
      >
        <g fill="none" stroke="#FFFFFF" strokeWidth="1.2">
          <path d="M-100 80 C 120 10, 260 180, 480 110 C 700 40, 860 190, 1280 90" />
          <path d="M-80 160 C 140 90, 290 250, 520 180 C 750 110, 910 260, 1300 170" />
          <path d="M-60 240 C 180 170, 320 330, 560 255 C 800 180, 940 340, 1320 245" />
          <path d="M-40 325 C 210 255, 360 400, 610 330 C 860 260, 990 405, 1340 320" />
          <ellipse cx="220" cy="180" rx="180" ry="110" />
          <ellipse cx="220" cy="180" rx="125" ry="74" />
          <ellipse cx="980" cy="240" rx="220" ry="120" />
        </g>
      </svg>

      {/* Top 3px Amber Gradient Accent Bar */}
      <div className="relative z-10 h-[3px] w-full bg-gradient-to-r from-[#F5A623] via-[#F5A623]/40 to-transparent" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-12 grid gap-10 md:grid-cols-3 items-start">
        {/* Column 1: Stacked Brand Identity & Blurb */}
        <div className="flex flex-col items-start">
          <div className="w-24 h-24 rounded-full overflow-hidden bg-white ring-4 ring-white/10 shadow-xl shrink-0">
            <img
              src={RESTAURANT_INFO.logoImage}
              alt={`Logo ${RESTAURANT_INFO.name}`}
              className="w-full h-full object-cover"
            />
          </div>

          <p className="mt-4 text-2xl font-extrabold tracking-tight uppercase leading-none">
            <span className="text-white">CUISINE </span>
            <span className="text-[#F5A623]">MIMA</span>
          </p>

          {lang === "fr" ? (
            <p className="mt-3 text-sm text-gray-300 leading-relaxed max-w-xs">
              <strong className="font-semibold text-white">Cuisine Mima</strong>{" "}
              est un restaurant marocain spécialisé dans les{" "}
              <strong className="font-semibold text-white">
                tajines mijotés en terre cuite
              </strong>
              , le{" "}
              <strong className="font-semibold text-white">
                couscous royal
              </strong>
              , les{" "}
              <strong className="font-semibold text-white">
                salades beldi
              </strong>{" "}
              et les{" "}
              <strong className="font-semibold text-white">
                desserts faits maison
              </strong>{" "}
              à Marrakech.
            </p>
          ) : lang === "ar" ? (
            <p className="mt-3 text-sm text-gray-300 leading-relaxed max-w-xs">
              <strong className="font-semibold text-white">كويزين ميما</strong>{" "}
              مطعم مغربي متخصص في{" "}
              <strong className="font-semibold text-white">
                الطواجن المطهوة في الفخار
              </strong>
              ،{" "}
              <strong className="font-semibold text-white">
                الكسكس الملكي
              </strong>
              ،{" "}
              <strong className="font-semibold text-white">
                السلطات البلدية
              </strong>{" "}
              و{" "}
              <strong className="font-semibold text-white">
                الحلويات المنزلية
              </strong>{" "}
              في مراكش.
            </p>
          ) : (
            <p className="mt-3 text-sm text-gray-300 leading-relaxed max-w-xs">
              <strong className="font-semibold text-white">Cuisine Mima</strong>{" "}
              is a Moroccan kitchen specializing in{" "}
              <strong className="font-semibold text-white">
                clay-pot tagines
              </strong>
              ,{" "}
              <strong className="font-semibold text-white">
                royal couscous
              </strong>
              ,{" "}
              <strong className="font-semibold text-white">
                beldi salads
              </strong>
              , and{" "}
              <strong className="font-semibold text-white">
                homemade desserts
              </strong>{" "}
              in Marrakech.
            </p>
          )}

          <div className="mt-4">
            {isOpen ? (
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-green-500/15 text-green-400 text-xs font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                {t.status.openNow}
              </span>
            ) : (
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/15 text-red-400 text-xs font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                {t.status.closedNow}
              </span>
            )}
          </div>
        </div>

        {/* Column 2: Contact */}
        <div className="md:pt-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4">
            {t.footer.contact}
          </h3>
          <ul className="space-y-3.5 text-sm">
            <li>
              <a
                href={`tel:${RESTAURANT_INFO.telRaw}`}
                className="inline-flex items-center gap-2.5 text-gray-200 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-gray-400 shrink-0" />
                <span>
                  {lang === "ar"
                    ? "الهاتف : "
                    : lang === "en"
                      ? "Tel: "
                      : "Tél. : "}
                  <span dir="ltr" className="inline-block">
                    {RESTAURANT_INFO.telFormatted}
                  </span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={RESTAURANT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-gray-200 hover:text-white transition-colors"
              >
                <WhatsAppOutlineIcon className="w-4 h-4 text-gray-400 shrink-0" />
                <span>
                  {lang === "ar" ? "واتساب : " : "WhatsApp : "}
                  <span dir="ltr" className="inline-block">
                    {RESTAURANT_INFO.phoneFormatted}
                  </span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={RESTAURANT_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-start gap-2.5 text-gray-200 hover:text-white transition-colors"
              >
                <MapPin className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                <span>{RESTAURANT_INFO.address}</span>
              </a>
            </li>
            <li>
              <a
                href={RESTAURANT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-gray-200 hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4 text-gray-400 shrink-0" />
                <span>@cuisinemima.ma</span>
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3: Horaires */}
        <div className="md:pt-2">
          <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4">
            <Clock className="w-3.5 h-3.5 text-gray-400" />
            <span>{t.footer.hours}</span>
          </h3>
          <ul className="space-y-1.5 text-sm">
            {OPENING_HOURS.map((row) => {
              const isToday = row.dayIndex === todayDayIndex
              return (
                <li
                  key={row.dayName}
                  className={`flex items-center justify-between px-2.5 py-1.5 -mx-2.5 rounded-lg ${
                    isToday
                      ? "bg-white/5 text-white font-semibold"
                      : "text-gray-400"
                  }`}
                >
                  <span>{t.days[row.dayIndex]}</span>
                  <span>{row.hours}</span>
                </li>
              )
            })}
          </ul>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-center sm:justify-start text-xs text-gray-500">
          <p>
            © 2026 {RESTAURANT_INFO.name}. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  )
}
