"use client"

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react"
import { OPENING_HOURS, RESTAURANT_INFO } from "@/data/menu"
import { UI_TEXT } from "@/data/translations"
import type { MenuItem, SelectedOption } from "@/types/menu"
import { useCart } from "./CartContext"
import { useLanguage } from "./LanguageContext"

interface ScheduleStatus {
  isOpen: boolean
  todayDayIndex: number
}

interface StorefrontUIContextValue {
  scheduleStatus: ScheduleStatus
  selectedProduct: MenuItem | null
  cartOpen: boolean
  checkoutOpen: boolean
  toastMessage: string | null
  openProductModal: (item: MenuItem) => void
  closeProductModal: () => void
  quickAdd: (item: MenuItem) => void
  confirmModalAdd: (
    item: MenuItem,
    quantity: number,
    selectedOptions: SelectedOption[]
  ) => void
  openCart: () => void
  closeCart: () => void
  openCheckout: () => void
  closeCheckout: () => void
  backToCart: () => void
}

const StorefrontUIContext = createContext<StorefrontUIContextValue | null>(null)

function getLocalScheduleStatus(): ScheduleStatus {
  try {
    const now = new Date()
    const localStr = now.toLocaleString("en-US", {
      timeZone: RESTAURANT_INFO.timezone,
    })
    const localDate = new Date(localStr)
    const dayIndex = localDate.getDay()
    const minutesNow = localDate.getHours() * 60 + localDate.getMinutes()
    const todayRule = OPENING_HOURS.find((h) => h.dayIndex === dayIndex)

    if (
      todayRule &&
      typeof todayRule.openMinutes === "number" &&
      typeof todayRule.closeMinutes === "number"
    ) {
      const openNow =
        minutesNow >= todayRule.openMinutes &&
        minutesNow < todayRule.closeMinutes
      return { isOpen: openNow, todayDayIndex: dayIndex }
    }
    return { isOpen: false, todayDayIndex: dayIndex }
  } catch {
    return { isOpen: true, todayDayIndex: 4 }
  }
}

export function StorefrontUIProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const { lang } = useLanguage()
  const { addToCart } = useCart()
  const [scheduleStatus, setScheduleStatus] = useState<ScheduleStatus>({
    isOpen: true,
    todayDayIndex: 4,
  })
  const [selectedProduct, setSelectedProduct] = useState<MenuItem | null>(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    setScheduleStatus(getLocalScheduleStatus())
  }, [])

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg)
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null)
    }, 2400)
  }, [])

  const quickAdd = useCallback(
    (item: MenuItem) => {
      addToCart(item, 1, [])
      showToast(UI_TEXT[lang].cart.addedToast(item.name))
    },
    [addToCart, showToast, lang]
  )

  const confirmModalAdd = useCallback(
    (item: MenuItem, quantity: number, selectedOptions: SelectedOption[]) => {
      addToCart(item, quantity, selectedOptions)
      showToast(UI_TEXT[lang].cart.addedQtyToast(quantity, item.name))
    },
    [addToCart, showToast, lang]
  )

  return (
    <StorefrontUIContext.Provider
      value={{
        scheduleStatus,
        selectedProduct,
        cartOpen,
        checkoutOpen,
        toastMessage,
        openProductModal: (item) => setSelectedProduct(item),
        closeProductModal: () => setSelectedProduct(null),
        quickAdd,
        confirmModalAdd,
        openCart: () => setCartOpen(true),
        closeCart: () => setCartOpen(false),
        openCheckout: () => {
          setCartOpen(false)
          setCheckoutOpen(true)
        },
        closeCheckout: () => setCheckoutOpen(false),
        backToCart: () => {
          setCheckoutOpen(false)
          setCartOpen(true)
        },
      }}
    >
      {children}
    </StorefrontUIContext.Provider>
  )
}

export function useStorefrontUI(): StorefrontUIContextValue {
  const ctx = useContext(StorefrontUIContext)
  if (!ctx) {
    throw new Error(
      "useStorefrontUI must be used within a StorefrontUIProvider"
    )
  }
  return ctx
}
