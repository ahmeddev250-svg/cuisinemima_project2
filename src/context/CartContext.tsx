"use client"

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react"
import type { CartItem, MenuItem, SelectedOption } from "@/types/menu"

interface CartContextValue {
  items: CartItem[]
  totalCount: number
  subtotal: number
  addToCart: (
    item: MenuItem,
    quantity: number,
    selectedOptions: SelectedOption[]
  ) => void
  updateQuantity: (cartKey: string, delta: number) => void
  removeItem: (cartKey: string) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

const STORAGE_KEY = "cuisinemima_cart_v1"

function buildCartKey(
  itemId: string,
  selectedOptions: SelectedOption[]
): string {
  if (!selectedOptions.length) return itemId
  const optionSig = [...selectedOptions]
    .sort((a, b) => a.groupId.localeCompare(b.groupId))
    .map((o) => `${o.groupId}:${o.choiceId}`)
    .join("|")
  return `${itemId}__${optionSig}`
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed)) {
          setItems(parsed)
        }
      }
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true)
    }
  }, [])

  useEffect(() => {
    if (!hydrated) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // ignore storage errors
    }
  }, [items, hydrated])

  const addToCart = useCallback(
    (item: MenuItem, quantity: number, selectedOptions: SelectedOption[]) => {
      const cartKey = buildCartKey(item.id, selectedOptions)
      const optionsTotal = selectedOptions.reduce(
        (sum, opt) => sum + (opt.priceDelta || 0),
        0
      )
      const unitPrice = item.price + optionsTotal

      setItems((prev) => {
        const existingIndex = prev.findIndex((c) => c.cartKey === cartKey)
        if (existingIndex !== -1) {
          const updated = [...prev]
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + quantity,
          }
          return updated
        }
        return [
          ...prev,
          {
            cartKey,
            item,
            quantity,
            selectedOptions,
            unitPrice,
          },
        ]
      })
    },
    []
  )

  const updateQuantity = useCallback((cartKey: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((c) =>
          c.cartKey === cartKey ? { ...c, quantity: c.quantity + delta } : c
        )
        .filter((c) => c.quantity > 0)
    )
  }, [])

  const removeItem = useCallback((cartKey: string) => {
    setItems((prev) => prev.filter((c) => c.cartKey !== cartKey))
  }, [])

  const clearCart = useCallback(() => {
    setItems([])
  }, [])

  const totalCount = items.reduce((sum, c) => sum + c.quantity, 0)
  const subtotal = items.reduce((sum, c) => sum + c.unitPrice * c.quantity, 0)

  return (
    <CartContext.Provider
      value={{
        items,
        totalCount,
        subtotal,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext)
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return ctx
}
