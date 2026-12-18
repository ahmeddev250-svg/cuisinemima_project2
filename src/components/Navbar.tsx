"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ShoppingCart } from "lucide-react"
import { RESTAURANT_INFO } from "@/data/menu"
import { UI_TEXT } from "@/data/translations"
import { useLanguage } from "@/context/LanguageContext"
import { useCart } from "@/context/CartContext"
import { useStorefrontUI } from "@/context/StorefrontUIContext"

export function Navbar() {
  const pathname = usePathname()
  const { lang, setLang } = useLanguage()
  const { totalCount } = useCart()
  const { openCart, scheduleStatus, cartPulseKey } = useStorefrontUI()
  const t = UI_TEXT[lang]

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
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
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
            <span className="block text-base sm:text-lg font-bold text-gray-900 leading-tight truncate group-hover:text-black">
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
        <div className="hidden sm:flex items-center gap-1.5 bg-[#F7F8FA] p-1 rounded-xl border border-gray-100">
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

        {/* Right Actions: Smooth FR/EN Switcher + Cart CTA */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Smooth Sliding FR / EN Toggle */}
          <div
            role="group"
            aria-label="Language switcher"
            className="relative inline-grid grid-cols-2 items-center rounded-xl bg-[#EEF0F4] p-0.5 border border-gray-200/70 w-[78px] h-9 select-none"
          >
            <span
              aria-hidden="true"
              className={`absolute top-0.5 bottom-0.5 left-0.5 w-[calc(50%-2px)] rounded-[10px] bg-[#111827] shadow-xs transition-transform duration-300 ease-out ${
                lang === "en" ? "translate-x-full" : "translate-x-0"
              }`}
            />
            <button
              type="button"
              onClick={() => setLang("fr")}
              aria-pressed={lang === "fr"}
              className={`relative z-10 text-xs font-bold tracking-wide transition-colors duration-200 cursor-pointer ${
                lang === "fr"
                  ? "text-white"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`relative z-10 text-xs font-bold tracking-wide transition-colors duration-200 cursor-pointer ${
                lang === "en"
                  ? "text-white"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              EN
            </button>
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
            <span className="hidden xs:inline sm:inline">{t.nav.cart}</span>
            {totalCount > 0 && (
              <span className="min-w-5 h-5 px-1.5 rounded-full bg-[#111827] text-white text-[11px] font-bold flex items-center justify-center">
                {totalCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile 3-Page Pill Row */}
      <div className="sm:hidden border-t border-gray-100 bg-[#F7F8FA]/90 px-4 py-2">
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
