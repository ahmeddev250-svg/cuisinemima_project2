"use client"

import { useEffect, useRef, useState } from "react"

interface AnimatedAddToCartButtonProps {
  label: string
  disabled?: boolean
  animateOnClick?: boolean
  onTrigger: (e: React.MouseEvent<HTMLButtonElement>) => void
  className?: string
  restCartLeft?: string
}

export function AnimatedAddToCartButton({
  label,
  disabled = false,
  animateOnClick = true,
  onTrigger,
  className = "",
  restCartLeft = "18%",
}: AnimatedAddToCartButtonProps) {
  const [animating, setAnimating] = useState(false)
  const [runId, setRunId] = useState(0)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled) return
    onTrigger(e)

    if (!animateOnClick) return

    setAnimating(true)
    setRunId((n) => n + 1)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      setAnimating(false)
    }, 1880)
  }

  return (
    <div dir="ltr" className="relative w-full">
      {/* Falling Item Box: starts just above the top edge of the button */}
      {animating && (
        <span
          key={`box-${runId}`}
          aria-hidden="true"
          className="atc-anim-box pointer-events-none absolute left-1/2 top-1/2 z-20 w-2.5 h-2.5 rounded-[2px] bg-[#111827] ring-1 ring-white/80 shadow-xs"
        />
      )}

      <button
        type="button"
        disabled={disabled}
        onClick={handleClick}
        style={
          {
            "--cart-rest-left": restCartLeft,
          } as React.CSSProperties
        }
        className={`relative overflow-hidden w-full inline-flex items-center justify-center transition-colors ${
          disabled
            ? "bg-gray-200 text-gray-400 cursor-not-allowed"
            : "bg-[#111827] hover:bg-black text-white cursor-pointer"
        } ${className}`}
      >
        {/* Animated Shopping Cart SVG (Outline -> Solid Filled Basket on item drop -> Drives right) */}
        {animating ? (
          <span
            key={`cart-${runId}`}
            aria-hidden="true"
            className="atc-anim-cart pointer-events-none absolute top-1/2 z-10 flex items-center justify-center"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-[18px] h-[18px]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* Solid white fill that activates once item drops in */}
              <path
                d="M6.2 6.5h14.3l-1.5 7.2a1.5 1.5 0 0 1-1.47 1.2H8.4a1.5 1.5 0 0 1-1.47-1.22L6.2 6.5z"
                fill="currentColor"
                stroke="none"
                className="atc-anim-fill"
              />
              {/* Cart frame & handle */}
              <path d="M2.5 3.5h2.6l2 10.2a1.5 1.5 0 0 0 1.47 1.2h8.96a1.5 1.5 0 0 0 1.47-1.2L20.5 6.5H5.8" />
              {/* Wheels */}
              <circle cx="9.2" cy="19.2" r="1.4" fill="currentColor" stroke="none" />
              <circle cx="17.2" cy="19.2" r="1.4" fill="currentColor" stroke="none" />
            </svg>
          </span>
        ) : null}

        {/* Resting State Content (Cart icon + Label) / Fading Label during animation */}
        <span
          key={animating ? `label-${runId}` : "label-rest"}
          className={`inline-flex items-center justify-center gap-2 ${
            animating ? "atc-anim-label" : ""
          }`}
        >
          {!animating && (
            <svg
              viewBox="0 0 24 24"
              className="w-[17px] h-[17px] shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M2.5 3.5h2.6l2 10.2a1.5 1.5 0 0 0 1.47 1.2h8.96a1.5 1.5 0 0 0 1.47-1.2L20.5 6.5H5.8" />
              <circle cx="9.2" cy="19.2" r="1.4" fill="currentColor" stroke="none" />
              <circle cx="17.2" cy="19.2" r="1.4" fill="currentColor" stroke="none" />
            </svg>
          )}
          <span className="truncate">{label}</span>
        </span>
      </button>
    </div>
  )
}
