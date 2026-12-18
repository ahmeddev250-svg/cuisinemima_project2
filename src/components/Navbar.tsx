"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Check, ChevronDown, ShoppingCart } from "lucide-react"
import { RESTAURANT_INFO } from "@/data/menu"
import { UI_TEXT } from "@/data/translations"
import { useLanguage, type Lang } from "@/context/LanguageContext"
import { useCart } from "@/context/CartContext"
import { useStorefrontUI } from "@/context/StorefrontUIContext"

function FranceFlag() {
  return (
    <svg
      viewBox="0 0 24 16"
      className="w-5 h-3.5 rounded-[3px] shadow-2xs ring-1 ring-black/10 shrink-0"
      aria-hidden="true"
    >
      <rect width="8" height="16" x="0" fill="#0055A4" />
      <rect width="8" height="16" x="8" fill="#FFFFFF" />
      <rect width="8" height="16" x="16" fill="#EF4135" />
    </svg>
  )
}

function UkFlag() {
  return (
    <svg
      viewBox="0 0 24 16"
      className="w-5 h-3.5 rounded-[3px] shadow-2xs ring-1 ring-black/10 shrink-0"
      aria-hidden="true"
    >
      <rect width="24" height="16" fill="#012169" />
      <path d="M0 0L24 16M24 0L0 16" stroke="#FFFFFF" strokeWidth="3.2" />
      <path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.6" />
      <path d="M12 0V16M0 8H24" stroke="#FFFFFF" strokeWidth="5" />
      <path d="M12 0V16M0 8H24" stroke="#C8102E" strokeWidth="2.8" />
    </svg>
  )
}

function MoroccoFlag() {
  return (
    <svg
      viewBox="0 0 24 16"
      className="w-5 h-3.5 rounded-[3px] shadow-2xs ring-1 ring-black/10 shrink-0"
      aria-hidden="true"
    >
      <rect width="24" height="16" fill="#C1272D" />
      <path
        d="M12 3.7L13.32 7.76L17.59 7.76L14.13 10.27L15.45 14.33L12 11.82L8.55 14.33L9.87 10.27L6.41 7.76L10.68 7.76Z"
        fill="none"
        stroke="#006233"
        strokeWidth="1.05"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const LANG_OPTIONS: Array<{
  code: Lang
  shortLabel: string
  nativeLabel: string
  Flag: () => React.JSX.Element
}> = [
  { code: "fr", shortLabel: "FR", nativeLabel: "Français", Flag: FranceFlag },
  { code: "en", shortLabel: "EN", nativeLabel: "English", Flag: UkFlag },
  { code: "ar", shortLabel: "AR", nativeLabel: "العربية", Flag: MoroccoFlag },
]

export function Navbar() {
  const pathname = usePathname()
  const { lang, setLang } = useLanguage()
  const { totalCount } = useCart()
  const { openCart, scheduleStatus, cartPulseKey } = useStorefrontUI()
  const [langMenuOpen, setLangMenuOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement | null>(null)
  const t = UI_TEXT[lang]

  const activeLang =
    LANG_OPTIONS.find((opt) => opt.code === lang) ?? LANG_OPTIONS[0]
  const ActiveFlag = activeLang.Flag

  useEffect(() => {
    if (!langMenuOpen) return
    const handlePointerDown = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setLangMenuOpen(false)
      }
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLangMenuOpen(false)
    }
    document.addEventListener("mousedown", handlePointerDown)
    window.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener("mousedown", handlePointerDown)
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [langMenuOpen])

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/menu", label: t.nav.menu },
    { href: "/a-propos", label: t.nav.about },
  ]

  return (
    <nav
      aria-label="Navigation principale"
      className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-gray-200/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2.5 sm:gap-3">
        {/* Brand Logo + Name */}
        <Link href="/" className="flex items-center gap-2.5 min-w-0 group">
          <div className="w-9 h-9 rounded-full overflow-hidden bg-white ring-1 ring-gray-200 shrink-0">
            <img
              src={RESTAURANT_INFO.logoImage}
              alt={`Logo ${RESTAURANT_INFO.name}`}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <span className="block text-sm sm:text-lg font-bold text-gray-900 leading-tight truncate group-hover:text-black">
              {RESTAURANT_INFO.name}
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-medium text-gray-500">
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  scheduleStatus.isOpen ? "bg-green-500" : "bg-red-500"
                }`}
              />
              {scheduleStatus.isOpen ? t.nav.openCity : t.nav.closed}
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-1.5 bg-[#F7F8FA] p-1 rounded-xl border border-gray-100">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  isActive
                    ? "bg-[#111827] text-white shadow-xs"
                    : "text-gray-600 hover:text-gray-900 hover:bg-white/80"
                }`}
              >
                {link.label}
              </Link>
            )
          })}
        </div>

        {/* Right Actions: Single Flag Language Button + Cart CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              aria-haspopup="listbox"
              aria-expanded={langMenuOpen}
              aria-label={`Langue : ${activeLang.nativeLabel}`}
              onClick={() => setLangMenuOpen((open) => !open)}
              className="inline-flex items-center gap-1.5 h-9 px-2.5 sm:px-3 rounded-xl bg-[#F7F8FA] hover:bg-[#EEF0F4] border border-gray-200/80 text-xs font-bold text-gray-800 transition-colors cursor-pointer"
            >
              <ActiveFlag />
              <span>{activeLang.shortLabel}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-gray-500 transition-transform duration-200 ${
                  langMenuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              role="listbox"
              aria-label="Choisir la langue"
              className={`absolute end-0 mt-2 w-40 rounded-xl bg-white border border-gray-100 shadow-xl p-1.5 z-50 origin-top transition-all duration-200 ${
                langMenuOpen
                  ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 scale-95 -translate-y-1 pointer-events-none"
              }`}
            >
              {LANG_OPTIONS.map(({ code, shortLabel, nativeLabel, Flag }) => {
                const isSelected = lang === code
                return (
                  <button
                    key={code}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      setLang(code)
                      setLangMenuOpen(false)
                    }}
                    className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#111827] text-white"
                        : "text-gray-700 hover:bg-[#F7F8FA]"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <Flag />
                      <span>{nativeLabel}</span>
                    </span>
                    {isSelected ? (
                      <Check className="w-3.5 h-3.5 text-[#F5A623] shrink-0" />
                    ) : (
                      <span className="text-[10px] font-bold text-gray-400">
                        {shortLabel}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Cart Button */}
          <button
            id="navbar-cart-btn"
            type="button"
            onClick={openCart}
            className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-2 rounded-xl bg-[#F5A623] hover:bg-[#e09410] text-white text-sm font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <span
              key={`nav-cart-${cartPulseKey}`}
              className={`inline-flex items-center ${
                cartPulseKey > 0 ? "animate-cart-bump" : ""
              }`}
            >
              <ShoppingCart className="w-4 h-4" />
            </span>
            <span className="hidden sm:inline">{t.nav.cart}</span>
            {totalCount > 0 && (
              <span className="min-w-5 h-5 px-1.5 rounded-full bg-[#111827] text-white text-[11px] font-bold flex items-center justify-center">
                {totalCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet 3-Page Pill Row */}
      <div className="md:hidden border-t border-gray-100 bg-[#F7F8FA]/90 px-4 py-2">
        <div className="grid grid-cols-3 gap-1.5">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-center py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  isActive
                    ? "bg-[#111827] text-white shadow-xs"
                    : "text-gray-700 bg-white border border-gray-200/70"
                }`}
              >
                {link.label}
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
