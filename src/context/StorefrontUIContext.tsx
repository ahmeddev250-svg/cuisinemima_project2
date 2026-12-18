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
import type { FlyToCartFlight } from "@/components/FlyToCartLayer"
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
  flights: FlyToCartFlight[]
  cartPulseKey: number
  openProductModal: (item: MenuItem) => void
  closeProductModal: () => void
  quickAdd: (item: MenuItem, sourceRect?: DOMRect | null) => void
  confirmModalAdd: (
    item: MenuItem,
    quantity: number,
    selectedOptions: SelectedOption[],
    sourceRect?: DOMRect | null
  ) => void
  completeFlight: (id: number) => void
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
  const [flights, setFlights] = useState<FlyToCartFlight[]>([])
  const [cartPulseKey, setCartPulseKey] = useState(0)

  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const flightIdRef = useRef(1)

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

  const launchFlight = useCallback(
    (image: string, sourceRect?: DOMRect | null) => {
      if (typeof window === "undefined") return

      const prefersReduced =
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches

      if (prefersReduced) {
        setCartPulseKey((k) => k + 1)
        return
      }

      const targetEl =
        document.getElementById("cart-fab") ||
        document.getElementById("navbar-cart-btn")

      if (!targetEl) {
        setCartPulseKey((k) => k + 1)
        return
      }

      const targetRect = targetEl.getBoundingClientRect()
      const startX = sourceRect
        ? sourceRect.left + sourceRect.width / 2
        : window.innerWidth / 2
      const startY = sourceRect
        ? sourceRect.top + sourceRect.height / 2
        : window.innerHeight / 2
      const endX = targetRect.left + targetRect.width / 2
      const endY = targetRect.top + targetRect.height / 2

      const id = flightIdRef.current++
      setFlights((prev) => [
        ...prev,
        { id, image, startX, startY, endX, endY },
      ])

      // Trigger bounce right as the flying dish arrives at the cart
      setTimeout(() => {
        setCartPulseKey((k) => k + 1)
      }, 560)
    },
    []
  )

  const completeFlight = useCallback((id: number) => {
    setFlights((prev) => prev.filter((f) => f.id !== id))
  }, [])

  const quickAdd = useCallback(
    (item: MenuItem, sourceRect?: DOMRect | null) => {
      addToCart(item, 1, [])
      launchFlight(item.image, sourceRect)
      showToast(UI_TEXT[lang].cart.addedToast(item.name))
    },
    [addToCart, launchFlight, showToast, lang]
  )

  const confirmModalAdd = useCallback(
    (
      item: MenuItem,
      quantity: number,
      selectedOptions: SelectedOption[],
      sourceRect?: DOMRect | null
    ) => {
      addToCart(item, quantity, selectedOptions)
      launchFlight(item.image, sourceRect)
      showToast(UI_TEXT[lang].cart.addedQtyToast(quantity, item.name))
    },
    [addToCart, launchFlight, showToast, lang]
  )

  return (
    <StorefrontUIContext.Provider
      value={{
        scheduleStatus,
        selectedProduct,
        cartOpen,
        checkoutOpen,
        toastMessage,
        flights,
        cartPulseKey,
        openProductModal: (item) => setSelectedProduct(item),
        closeProductModal: () => setSelectedProduct(null),
        quickAdd,
        confirmModalAdd,
        completeFlight,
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
