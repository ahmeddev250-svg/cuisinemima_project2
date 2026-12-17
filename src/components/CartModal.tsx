"use client"

import { useEffect, useState } from "react"
import { Minus, Plus, ShoppingCart, X } from "lucide-react"
import { useCart } from "@/context/CartContext"
import { useLanguage } from "@/context/LanguageContext"
import { formatPrice } from "@/data/menu"
import { UI_TEXT } from "@/data/translations"

interface CartModalProps {
  open: boolean
  onClose: () => void
  onCheckout: () => void
}

export function CartModal({ open, onClose, onCheckout }: CartModalProps) {
  const { lang } = useLanguage()
  const t = UI_TEXT[lang]
  const { items, subtotal, updateQuantity, clearCart } = useCart()
  const [expandedKey, setExpandedKey] = useState<string | null>(null)

  useEffect(() => {
    if (!open) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", handleKey)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", handleKey)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl w-full max-w-lg max-h-[88vh] flex flex-col overflow-hidden shadow-2xl"
      >
        {/* Header */}
        <div className="px-6 pt-5 pb-3 flex items-center justify-between">
          <h2
            id="cart-modal-title"
            className="text-xl font-bold text-gray-900"
          >
            {t.cart.title}
          </h2>
          <button
            type="button"
            aria-label="Fermer le panier"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="px-6 py-12 flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-[#F7F8FA] flex items-center justify-center text-gray-400 mb-4">
              <ShoppingCart className="w-7 h-7" />
            </div>
            <p className="text-base font-bold text-gray-900">
              {t.cart.emptyTitle}
            </p>
            <p className="text-sm text-gray-500 mt-1">{t.cart.emptySub}</p>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 px-6 py-2.5 rounded-xl bg-[#111827] hover:bg-black text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              {t.cart.browseMenu}
            </button>
          </div>
        ) : (
          <>
            {/* Subheader */}
            <div className="px-6 pb-3 flex items-center justify-between">
              <span className="text-sm font-bold text-gray-900">
                {t.cart.orderLabel}
              </span>
              <button
                type="button"
                onClick={clearCart}
                className="text-sm font-medium text-red-500 hover:text-red-600 transition-colors cursor-pointer"
              >
                {t.cart.clearAll}
              </button>
            </div>

            {/* Cart Item Rows */}
            <div className="overflow-y-auto px-6 divide-y divide-gray-100 flex-1">
              {items.map((entry) => {
                const isExpanded = expandedKey === entry.cartKey
                const optionsSummary = entry.selectedOptions
                  .map((o) => o.choiceLabel)
                  .join(", ")

                return (
                  <div
                    key={entry.cartKey}
                    className="py-4 flex items-start justify-between gap-4"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <img
                        src={entry.item.image}
                        alt={entry.item.name}
                        className="w-12 h-12 rounded-full object-cover shrink-0 border border-gray-100"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-gray-900 leading-snug">
                          {entry.item.name}
                        </p>
                        {optionsSummary && (
                          <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">
                            {optionsSummary}
                          </p>
                        )}
                        <p className="text-xs text-gray-500 mt-1.5">
                          {formatPrice(entry.unitPrice)} × {entry.quantity}
                        </p>

                        {entry.selectedOptions.length > 0 && (
                          <>
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedKey(
                                  isExpanded ? null : entry.cartKey
                                )
                              }
                              className="text-xs text-gray-400 hover:text-gray-600 mt-1.5 cursor-pointer"
                            >
                              {isExpanded
                                ? t.cart.hideOptions
                                : t.cart.showOptions}
                            </button>

                            {isExpanded && (
                              <ul className="mt-2 space-y-1 bg-[#F7F8FA] rounded-lg px-3 py-2 text-xs text-gray-600">
                                {entry.selectedOptions.map((opt) => (
                                  <li key={`${opt.groupId}-${opt.choiceId}`}>
                                    <span className="font-semibold text-gray-800">
                                      {opt.groupTitle}:
                                    </span>{" "}
                                    {opt.choiceLabel}
                                  </li>
                                ))}
                              </ul>
                            )}
                          </>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-3 shrink-0">
                      <span className="text-sm font-bold text-gray-900">
                        {formatPrice(entry.unitPrice * entry.quantity)}
                      </span>
                      <div className="inline-flex items-center gap-2.5">
                        <button
                          type="button"
                          aria-label="Retirer 1"
                          onClick={() => updateQuantity(entry.cartKey, -1)}
                          className="w-7 h-7 rounded-full border border-gray-200 hover:bg-gray-100 flex items-center justify-center text-gray-600 transition-colors cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-sm font-bold text-gray-900 min-w-[1rem] text-center">
                          {entry.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Ajouter 1"
                          onClick={() => updateQuantity(entry.cartKey, 1)}
                          className="w-7 h-7 rounded-full border border-gray-200 hover:bg-gray-100 flex items-center justify-center text-gray-600 transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Footer Totals + Commander CTA */}
            <div className="px-6 pt-4 pb-6 border-t border-gray-100 bg-white space-y-4">
              <div className="flex items-start justify-between">
                <span className="text-sm font-semibold text-gray-700">
                  {t.cart.total}
                </span>
                <div className="text-right">
                  <p className="text-base font-bold text-gray-900">
                    {formatPrice(subtotal)}
                  </p>
                  <p className="text-xs text-gray-400">
                    {t.cart.plusDelivery}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onCheckout}
                className="w-full py-3.5 rounded-xl bg-[#111827] hover:bg-black text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {t.cart.checkout}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
