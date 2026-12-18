"use client"

import { useEffect, useRef } from "react"

export interface FlyToCartFlight {
  id: number
  image: string
  startX: number
  startY: number
  endX: number
  endY: number
}

function FlyingDishItem({
  flight,
  onDone,
}: {
  flight: FlyToCartFlight
  onDone: (id: number) => void
}) {
  const elRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const el = elRef.current
    if (!el) {
      onDone(flight.id)
      return
    }

    const dx = flight.endX - flight.startX
    const dy = flight.endY - flight.startY
    // Lift peak upward for a natural curved parabolic arc
    const peakLift = Math.min(-70, Math.min(0, dy) - 70)

    const anim = el.animate(
      [
        {
          transform: "translate3d(0px, 0px, 0) scale(1) rotate(0deg)",
          opacity: 1,
          offset: 0,
        },
        {
          transform: `translate3d(${dx * 0.35}px, ${dy * 0.25 + peakLift}px, 0) scale(0.92) rotate(-8deg)`,
          opacity: 1,
          offset: 0.35,
        },
        {
          transform: `translate3d(${dx * 0.8}px, ${dy * 0.78 + peakLift * 0.25}px, 0) scale(0.45) rotate(8deg)`,
          opacity: 0.92,
          offset: 0.82,
        },
        {
          transform: `translate3d(${dx}px, ${dy}px, 0) scale(0.18) rotate(14deg)`,
          opacity: 0.25,
          offset: 1,
        },
      ],
      {
        duration: 640,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "forwards",
      }
    )

    anim.onfinish = () => onDone(flight.id)
    anim.oncancel = () => onDone(flight.id)

    return () => {
      anim.cancel()
    }
  }, [flight, onDone])

  return (
    <div
      ref={elRef}
      style={{
        left: `${flight.startX - 30}px`,
        top: `${flight.startY - 30}px`,
      }}
      className="fixed z-[100] w-[60px] h-[60px] rounded-full overflow-hidden bg-white ring-2 ring-[#F5A623] shadow-[0_12px_28px_rgba(17,24,39,0.28)] pointer-events-none will-change-transform"
    >
      <img
        src={flight.image}
        alt=""
        className="w-full h-full object-cover"
      />
    </div>
  )
}

export function FlyToCartLayer({
  flights,
  onFlightComplete,
}: {
  flights: FlyToCartFlight[]
  onFlightComplete: (id: number) => void
}) {
  if (flights.length === 0) return null

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100]">
      {flights.map((flight) => (
        <FlyingDishItem
          key={flight.id}
          flight={flight}
          onDone={onFlightComplete}
        />
      ))}
    </div>
  )
}
