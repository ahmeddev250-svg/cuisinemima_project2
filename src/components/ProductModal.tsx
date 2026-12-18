"use client"

import { useEffect, useRef, useState } from "react"
import { Check, Minus, Plus, X } from "lucide-react"
import type { MenuItem, SelectedOption } from "@/types/menu"
import { formatPrice } from "@/data/menu"
import { UI_TEXT } from "@/data/translations"
import { useLanguage } from "@/context/LanguageContext"
import { AnimatedAddToCartButton } from "./AnimatedAddToCartButton"

interface ProductModalProps {
  item: MenuItem | null
  onClose: () => void
  onConfirmAdd: (
    item: MenuItem,
    quantity: number,
    selectedOptions: SelectedOption[],
    sourceRect?: DOMRect | null
  ) => void
}

export function ProductModal({
  item,
  onClose,
  onConfirmAdd,
}: ProductModalProps) {
  const { lang } = useLanguage()
  const t = UI_TEXT[lang]
  const [quantity, setQuantity] = useState(1)
  const [selections, setSelections] = useState<Record<string, string>>({})
  const [isAdding, setIsAdding] = useState(false)
  const imgRef = useRef<HTMLImageElement | null>(null)
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    setQuantity(1)
    setSelections({})
    setIsAdding(false)
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
  }, [item])

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
    }
  }, [])

  useEffect(() => {
    if (!item) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", handleKey)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", handleKey)
    }
  }, [item, onClose])

  if (!item) return null

  const groups = item.optionGroups ?? []
  const allRequiredSelected = groups.every(
    (g) => !g.required || Boolean(selections[g.id])
  )

  const selectedList: SelectedOption[] = groups.flatMap((group) => {
    const choiceId = selections[group.id]
    if (!choiceId) return []
    const choice = group.choices.find((c) => c.id === choiceId)
    if (!choice) return []
    return [
      {
        groupId: group.id,
        groupTitle: group.title,
        choiceId: choice.id,
        choiceLabel: choice.label,
        priceDelta: choice.priceDelta ?? 0,
      },
    ]
  })

  const unitPrice =
    item.price + selectedList.reduce((sum, opt) => sum + opt.priceDelta, 0)
  const totalPrice = unitPrice * quantity

  const handleSubmit = () => {
    if (!allRequiredSelected || isAdding) return
    setIsAdding(true)
    const rect = imgRef.current?.getBoundingClientRect() ?? null
    onConfirmAdd(item, quantity, selectedList, rect)
    closeTimerRef.current = setTimeout(() => {
      setIsAdding(false)
      onClose()
    }, 1350)
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] flex flex-col overflow-hidden shadow-2xl"
      >
        {/* Top Photo */}
        <div className="relative w-full aspect-[16/10] shrink-0 bg-[#F7F8FA] overflow-hidden">
          <img
            ref={imgRef}
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            aria-label="Fermer"
            onClick={onClose}
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 hover:bg-white shadow-md flex items-center justify-center text-gray-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Details & Options */}
        <div className="overflow-y-auto px-5 py-4 flex-1 space-y-5">
          <div>
            <h2
              id="product-modal-title"
              className="text-xl font-bold text-gray-900 leading-snug"
            >
              {item.name}
            </h2>
            <p className="text-lg font-bold text-gray-900 mt-1">
              {item.priceLabel ?? formatPrice(item.price)}
            </p>
            {item.description && (
              <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                {item.description}
              </p>
            )}
            {item.ingredients && item.ingredients.length > 0 && (
              <div className="mt-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-1.5">
                  {t.productModal.ingredients}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {item.ingredients.map((ing) => (
                    <span
                      key={ing}
                      className="px-2.5 py-1 rounded-full bg-[#F7F8FA] border border-gray-200/80 text-xs font-medium text-gray-700"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {groups.map((group) => {
            const chosenId = selections[group.id]
            const isSatisfied = !group.required || Boolean(chosenId)
            return (
              <div
                key={group.id}
                className="pt-4 border-t border-gray-100 space-y-2.5"
              >
                <div>
                  <h3 className="text-base font-bold text-gray-900">
                    {group.title}
                  </h3>
                  {group.required && (
                    <p
                      className={`text-xs font-medium mt-0.5 inline-flex items-center gap-1 ${
                        isSatisfied ? "text-green-600" : "text-red-500"
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>{t.productModal.chooseOne}</span>
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  {group.choices.map((choice) => {
                    const isChecked = chosenId === choice.id
                    return (
                      <label
                        key={choice.id}
                        className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-3 cursor-pointer transition-colors ${
                          isChecked
                            ? "border-[#111827] bg-gray-50"
                            : "border-gray-200 hover:border-gray-300 bg-white"
                        }`}
                      >
                        <span className="flex items-center gap-3 min-w-0">
                          <input
                            type="radio"
                            name={`option-${group.id}`}
                            value={choice.id}
                            checked={isChecked}
                            onChange={() =>
                              setSelections((prev) => ({
                                ...prev,
                                [group.id]: choice.id,
                              }))
                            }
                            className="sr-only"
                          />
                          <span
                            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                              isChecked
                                ? "border-[#111827] bg-[#111827]"
                                : "border-gray-300 bg-white"
                            }`}
                          >
                            {isChecked && (
                              <span className="w-2 h-2 rounded-full bg-white" />
                            )}
                          </span>
                          <span className="text-sm font-medium text-gray-800">
                            {choice.label}
                          </span>
                        </span>

                        {choice.priceDelta ? (
                          <span className="text-xs font-semibold text-gray-600 shrink-0">
                            +{formatPrice(choice.priceDelta)}
                          </span>
                        ) : null}
                      </label>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>

        {/* Sticky Footer: Quantity + Submit */}
        <div className="border-t border-gray-100 bg-white px-5 py-4 flex items-center gap-3 shrink-0">
          <div className="inline-flex items-center border border-gray-200 rounded-xl bg-white">
            <button
              type="button"
              aria-label="Diminuer la quantité"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="w-10 h-11 flex items-center justify-center text-gray-600 hover:text-gray-900 disabled:opacity-40 cursor-pointer"
              disabled={quantity <= 1}
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-8 text-center text-sm font-bold text-gray-900">
              {quantity}
            </span>
            <button
              type="button"
              aria-label="Augmenter la quantité"
              onClick={() => setQuantity((q) => q + 1)}
              className="w-10 h-11 flex items-center justify-center text-gray-600 hover:text-gray-900 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 min-w-0">
            <AnimatedAddToCartButton
              label={`${t.productModal.addPrefix} ${quantity} ${t.productModal.forWord} ${formatPrice(totalPrice)}`}
              disabled={!allRequiredSelected}
              onTrigger={handleSubmit}
              className="h-11 rounded-xl text-sm font-semibold px-4"
              restCartLeft="15%"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
