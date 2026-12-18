"use client"

import { useEffect, useState } from "react"
import { useCart } from "@/context/CartContext"
import { useStorefrontUI } from "@/context/StorefrontUIContext"
import { Navbar } from "./Navbar"
import { Footer } from "./Footer"
import { FloatingControls } from "./FloatingControls"
import { StickyBottomBar } from "./StickyBottomBar"
import { ProductModal } from "./ProductModal"
import { CartModal } from "./CartModal"
import { CheckoutModal } from "./CheckoutModal"
import { FlyToCartLayer } from "./FlyToCartLayer"

export function SiteShell({ children }: { children: React.ReactNode }) {
  const { totalCount } = useCart()
  const {
    scheduleStatus,
    selectedProduct,
    cartOpen,
    checkoutOpen,
    toastMessage,
    flights,
    cartPulseKey,
    closeProductModal,
    confirmModalAdd,
    completeFlight,
    openCart,
    closeCart,
    openCheckout,
    closeCheckout,
    backToCart,
  } = useStorefrontUI()

  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 320)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA]">
      <Navbar />

      <div className="flex-1 flex flex-col">{children}</div>

      <Footer
        isOpen={scheduleStatus.isOpen}
        todayDayIndex={scheduleStatus.todayDayIndex}
      />

      <FloatingControls
        cartCount={totalCount}
        pulseKey={cartPulseKey}
        showScrollTop={showScrollTop}
        onOpenCart={openCart}
        onScrollTop={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      />

      <StickyBottomBar />

      <FlyToCartLayer flights={flights} onFlightComplete={completeFlight} />

      {toastMessage && (
        <div
          role="status"
          className="fixed left-1/2 -translate-x-1/2 bottom-24 z-50 bg-[#111827] text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full shadow-lg whitespace-nowrap"
        >
          {toastMessage}
        </div>
      )}

      <ProductModal
        item={selectedProduct}
        onClose={closeProductModal}
        onConfirmAdd={confirmModalAdd}
      />

      <CartModal
        open={cartOpen}
        onClose={closeCart}
        onCheckout={openCheckout}
      />

      <CheckoutModal
        open={checkoutOpen}
        onBack={backToCart}
        onClose={closeCheckout}
      />
    </div>
  )
}
