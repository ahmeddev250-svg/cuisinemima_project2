"use client"

import { useEffect, useRef } from "react"
import "leaflet/dist/leaflet.css"

interface InteractiveDeliveryMapProps {
  lat: number
  lng: number
  hintText: string
  onPickLocation: (lat: number, lng: number) => void
}

export function InteractiveDeliveryMap({
  lat,
  lng,
  hintText,
  onPickLocation,
}: InteractiveDeliveryMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const mapRef = useRef<import("leaflet").Map | null>(null)
  const markerRef = useRef<import("leaflet").Marker | null>(null)
  const callbackRef = useRef(onPickLocation)

  callbackRef.current = onPickLocation

  useEffect(() => {
    let cancelled = false

    async function initMap() {
      if (!containerRef.current || mapRef.current) return
      const L = await import("leaflet")
      if (cancelled || !containerRef.current) return

      const map = L.map(containerRef.current, {
        center: [lat, lng],
        zoom: 15,
        zoomControl: true,
        attributionControl: true,
      })

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: "&copy; OpenStreetMap",
      }).addTo(map)

      const pinIcon = L.divIcon({
        className: "cuisinemima-map-pin-wrapper",
        html: '<span class="cuisinemima-map-pin"></span>',
        iconSize: [28, 28],
        iconAnchor: [14, 28],
      })

      const marker = L.marker([lat, lng], {
        draggable: true,
        icon: pinIcon,
      }).addTo(map)

      marker.on("dragend", () => {
        const pos = marker.getLatLng()
        callbackRef.current(pos.lat, pos.lng)
      })

      map.on("click", (e) => {
        const nextLat = e.latlng.lat
        const nextLng = e.latlng.lng
        marker.setLatLng([nextLat, nextLng])
        callbackRef.current(nextLat, nextLng)
      })

      mapRef.current = map
      markerRef.current = marker

      // Ensure proper sizing inside modal animation
      setTimeout(() => {
        if (!cancelled) map.invalidateSize()
      }, 120)
    }

    initMap()

    return () => {
      cancelled = true
      if (mapRef.current) {
        mapRef.current.remove()
        mapRef.current = null
        markerRef.current = null
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Smoothly pan marker when coordinates change from GPS, dropdown, or search
  useEffect(() => {
    const map = mapRef.current
    const marker = markerRef.current
    if (!map || !marker) return

    const current = marker.getLatLng()
    const moved =
      Math.abs(current.lat - lat) > 0.00005 ||
      Math.abs(current.lng - lng) > 0.00005

    if (moved) {
      marker.setLatLng([lat, lng])
      map.setView([lat, lng], Math.max(map.getZoom(), 15), { animate: true })
    }
  }, [lat, lng])

  return (
    <div className="relative rounded-xl overflow-hidden border border-gray-200 bg-gray-100 h-52">
      <div ref={containerRef} className="w-full h-full z-0" />
      <div className="pointer-events-none absolute bottom-2 left-2 z-[400] px-2.5 py-1 rounded-lg bg-white/95 backdrop-blur-xs border border-gray-200/80 shadow-xs text-[11px] font-medium text-gray-700">
        {hintText}
      </div>
    </div>
  )
}
