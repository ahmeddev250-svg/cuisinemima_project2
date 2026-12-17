"use client"

import { ArrowUp, ShoppingCart } from "lucide-react"

interface FloatingControlsProps {
  cartCount: number
  showScrollTop: boolean
  onOpenCart: () => void
  onScrollTop: () => void
}

export function FloatingControls({
  cartCount,
  showScrollTop,
  onOpenCart,
  onScrollTop,
}: FloatingControlsProps) {
  return (
    <>
      {/* Scroll-to-Top Button (Left) */}
      {showScrollTop && (
        <button
          type="button"
          aria-label="Remonter en haut"
          onClick={onScrollTop}
          className="fixed left-4 bottom-[calc(5.25rem+env(safe-area-inset-bottom,0px))] z-40 w-9 h-9 rounded-full bg-white border border-gray-200 shadow-md text-gray-700 hover:bg-gray-50 hover:text-gray-900 flex items-center justify-center transition-all cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* Floating Cart FAB (Right) */}
      <button
        id="cart-fab"
        type="button"
        aria-label={`Ouvrir le panier (${cartCount} article${cartCount > 1 ? "s" : ""})`}
        onClick={onOpenCart}
        className="fixed right-6 bottom-[calc(5.25rem+env(safe-area-inset-bottom,0px))] z-40 w-14 h-14 rounded-full bg-[#F5A623] hover:bg-[#e09410] text-white shadow-xl flex items-center justify-center transition-transform hover:scale-105 active:scale-95 cursor-pointer"
      >
        <ShoppingCart className="w-6 h-6" />
        {cartCount > 0 && (
          <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
            {cartCount}
          </span>
        )}
      </button>
    </>
  )
}
