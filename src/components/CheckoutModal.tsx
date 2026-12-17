"use client"

import { useEffect, useState } from "react"
import {
  ArrowLeft,
  Banknote,
  CheckCircle2,
  MapPin,
  Navigation,
  Search,
} from "lucide-react"
import { useCart } from "@/context/CartContext"
import { useLanguage } from "@/context/LanguageContext"
import { MARRAKECH_ZONES, RESTAURANT_INFO, formatPrice } from "@/data/menu"
import { UI_TEXT } from "@/data/translations"

interface CheckoutModalProps {
  open: boolean
  onBack: () => void
  onClose: () => void
}

export function CheckoutModal({ open, onBack, onClose }: CheckoutModalProps) {
  const { lang } = useLanguage()
  const t = UI_TEXT[lang]
  const { items, subtotal, clearCart } = useCart()
  const [fullName, setFullName] = useState("")
  const [phone, setPhone] = useState("")
  const [deliveryMode, setDeliveryMode] = useState<"pickup" | "delivery">(
    "delivery"
  )
  const [addressQuery, setAddressQuery] = useState("")
  const [selectedAddress, setSelectedAddress] = useState<{
    label: string
    fee: number
    lat: number
    lng: number
  } | null>(null)
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [gpsStatus, setGpsStatus] = useState<string | null>(null)
  const [comment, setComment] = useState("")
  const [orderPlaced, setOrderPlaced] = useState<{
    orderNumber: string
    orderTime: string
    whatsappHref: string
    total: number
    deliveryLabel?: string
    locationUrl?: string
  } | null>(null)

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

  const filteredZones = addressQuery.trim()
    ? MARRAKECH_ZONES.filter((z) =>
        z.label.toLowerCase().includes(addressQuery.toLowerCase())
      )
    : MARRAKECH_ZONES

  const hasTypedAddress = addressQuery.trim().length >= 4
  const deliveryFee =
    deliveryMode === "pickup"
      ? 0
      : selectedAddress
        ? selectedAddress.fee
        : hasTypedAddress
          ? 20
          : null
  const grandTotal = subtotal + (deliveryFee ?? 0)

  const hasCustomerInfo = fullName.trim().length >= 2 && phone.trim().length >= 8
  const hasDeliveryTarget =
    deliveryMode === "pickup" || Boolean(selectedAddress) || hasTypedAddress
  const canSubmit = hasCustomerInfo && hasDeliveryTarget && items.length > 0

  const mapLat = selectedAddress?.lat ?? RESTAURANT_INFO.coordinates.lat
  const mapLng = selectedAddress?.lng ?? RESTAURANT_INFO.coordinates.lng
  const mapDelta = 0.015
  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${
    mapLng - mapDelta
  }%2C${mapLat - mapDelta}%2C${mapLng + mapDelta}%2C${
    mapLat + mapDelta
  }&layer=mapnik&marker=${mapLat}%2C${mapLng}`

  const handleGeolocate = () => {
    setGpsStatus(t.checkout.gpsSearching)
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setGpsStatus(t.checkout.gpsUnavailable)
      return
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude
        const lng = pos.coords.longitude
        const label = `Position GPS (${lat.toFixed(5)}, ${lng.toFixed(5)})`
        setAddressQuery(label)
        setSelectedAddress({ label, fee: 20, lat, lng })
        setGpsStatus(t.checkout.gpsDetected)
        setShowSuggestions(false)
      },
      () => {
        setGpsStatus(t.checkout.gpsUnavailable)
      },
      { timeout: 5000 }
    )
  }

  const handlePlaceOrder = () => {
    if (!canSubmit) return
    const orderNumber = `MIMA-${Math.floor(1000 + Math.random() * 9000)}`
    const now = new Date()
    const datePart = new Intl.DateTimeFormat("fr-FR", {
      timeZone: RESTAURANT_INFO.timezone,
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }).format(now)
    const timePart = new Intl.DateTimeFormat("fr-FR", {
      timeZone: RESTAURANT_INFO.timezone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(now)
    const orderTime = `${datePart} à ${timePart}`

    const effectiveAddress = selectedAddress?.label ?? addressQuery.trim()
    const locationUrl =
      deliveryMode === "delivery"
        ? selectedAddress
          ? `https://www.google.com/maps?q=${selectedAddress.lat},${selectedAddress.lng}`
          : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              `${effectiveAddress}, ${RESTAURANT_INFO.city}`
            )}`
        : undefined

    const lines = [
      `Bonjour ${RESTAURANT_INFO.name} ! Nouvelle commande #${orderNumber}`,
      `Date & Heure : ${orderTime}`,
      `Client : ${fullName.trim()} (${phone.trim()})`,
      `Mode : ${deliveryMode === "pickup" ? "À emporter" : "Livraison"}`,
      ...(deliveryMode === "delivery" && locationUrl
        ? [`Localisation client : ${locationUrl}`]
        : []),
      "",
      "Articles :",
      ...items.map((entry) => {
        const opts = entry.selectedOptions.length
          ? ` (${entry.selectedOptions.map((o) => o.choiceLabel).join(", ")})`
          : ""
        return `• ${entry.quantity}x ${entry.item.name}${opts} : ${formatPrice(
          entry.unitPrice * entry.quantity
        )}`
      }),
      "",
      comment.trim() ? `Commentaire : ${comment.trim()}` : "",
      ...(deliveryMode === "delivery" && deliveryFee !== null
        ? [`Frais de livraison : ${formatPrice(deliveryFee)}`]
        : []),
      `Total : ${formatPrice(grandTotal)} (Espèce)`,
    ]
      .filter((line, idx, arr) => line !== "" || (idx > 0 && arr[idx - 1] !== ""))
      .join("\n")

    const whatsappHref = `${RESTAURANT_INFO.whatsappUrl}?text=${encodeURIComponent(
      lines
    )}`
    setOrderPlaced({
      orderNumber,
      orderTime,
      whatsappHref,
      total: grandTotal,
      deliveryLabel:
        deliveryMode === "delivery" ? effectiveAddress : t.checkout.pickup,
    })
    clearCart()
  }

  const submitButtonLabel = !hasDeliveryTarget
    ? t.checkout.chooseAddress
    : !hasCustomerInfo
      ? t.checkout.fillInfo
      : t.checkout.confirmBtn(formatPrice(grandTotal))

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#F7F8FA] rounded-2xl w-full max-w-lg max-h-[90vh] flex flex-col overflow-hidden shadow-2xl"
      >
        {/* Top Bar */}
        <div className="bg-white px-5 py-4 flex items-center gap-3 border-b border-gray-100 shrink-0">
          <button
            type="button"
            aria-label="Retour"
            onClick={orderPlaced ? onClose : onBack}
            className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-800 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <h2
            id="checkout-modal-title"
            className="text-lg font-bold text-gray-900"
          >
            Checkout
          </h2>
        </div>

        {orderPlaced ? (
          <div className="p-6 bg-white flex flex-col items-center text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">
                {t.checkout.confirmedTitle}
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                {t.checkout.refLabel}{" "}
                <span className="font-semibold text-gray-900">
                  {orderPlaced.orderNumber}
                </span>{" "}
                · {t.checkout.total}{" "}
                <span className="font-semibold text-gray-900">
                  {formatPrice(orderPlaced.total)}
                </span>
              </p>
              <p className="text-xs text-gray-400 mt-1">
                {orderPlaced.orderTime}
              </p>
              {orderPlaced.deliveryLabel && (
                <p className="text-xs text-gray-500 mt-1.5">
                  {orderPlaced.deliveryLabel}
                </p>
              )}
            </div>
            <div className="w-full flex flex-col gap-2.5 pt-2">
              <a
                href={orderPlaced.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-sm font-semibold transition-colors text-center"
              >
                {t.checkout.sendWhatsapp}
              </a>
              <button
                type="button"
                onClick={() => {
                  setOrderPlaced(null)
                  onClose()
                }}
                className="w-full py-3 rounded-xl bg-[#111827] hover:bg-black text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {t.checkout.backToMenu}
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Scrollable Checkout Form */}
            <div className="overflow-y-auto p-4 space-y-5 flex-1">
              {/* VOS INFOS */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2 px-1">
                  {t.checkout.yourInfo}
                </p>
                <div className="bg-white rounded-2xl p-4 border border-gray-100 space-y-4 shadow-xs">
                  <div>
                    <label
                      htmlFor="checkout-name"
                      className="block text-sm font-semibold text-gray-900 mb-1.5"
                    >
                      {t.checkout.fullName}{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={t.checkout.fullName}
                      className="w-full rounded-xl bg-[#F7F8FA] border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#F5A623] focus:ring-2 focus:ring-[#F5A623]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-phone"
                      className="block text-sm font-semibold text-gray-900 mb-1.5"
                    >
                      {t.checkout.phone}{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t.checkout.phonePlaceholder}
                      className="w-full rounded-xl bg-[#F7F8FA] border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#F5A623] focus:ring-2 focus:ring-[#F5A623]/20"
                    />
                  </div>
                </div>
              </div>

              {/* DÉTAILS DE LIVRAISON */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2 px-1">
                  {t.checkout.deliveryDetails}
                </p>
                <div className="bg-white rounded-2xl p-4 border border-gray-100 space-y-4 shadow-xs">
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setDeliveryMode("pickup")}
                      className={`py-2.5 px-4 rounded-full text-sm transition-colors cursor-pointer ${
                        deliveryMode === "pickup"
                          ? "bg-[#F5A623] text-white font-semibold shadow-sm"
                          : "bg-white border border-gray-200 text-gray-700 font-medium hover:bg-gray-50"
                      }`}
                    >
                      {t.checkout.pickup}
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeliveryMode("delivery")}
                      className={`py-2.5 px-4 rounded-full text-sm transition-colors cursor-pointer ${
                        deliveryMode === "delivery"
                          ? "bg-[#F5A623] text-white font-semibold shadow-sm"
                          : "bg-white border border-gray-200 text-gray-700 font-medium hover:bg-gray-50"
                      }`}
                    >
                      {t.checkout.delivery}
                    </button>
                  </div>

                  {deliveryMode === "pickup" ? (
                    <div className="rounded-xl bg-[#F7F8FA] border border-gray-200 p-3.5 flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-[#F5A623] shrink-0 mt-0.5" />
                      <div className="text-sm">
                        <p className="font-semibold text-gray-900">
                          {t.checkout.pickupTitle}
                        </p>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {RESTAURANT_INFO.address}, {RESTAURANT_INFO.city}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="relative">
                        <label
                          htmlFor="checkout-address"
                          className="block text-sm font-semibold text-gray-900 mb-1.5"
                        >
                          {t.checkout.deliveryAddress}
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            id="checkout-address"
                            type="text"
                            value={addressQuery}
                            onFocus={() => setShowSuggestions(true)}
                            onChange={(e) => {
                              setAddressQuery(e.target.value)
                              setSelectedAddress(null)
                              setShowSuggestions(true)
                            }}
                            placeholder={t.checkout.addressPlaceholder}
                            className="flex-1 rounded-xl bg-white border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#F5A623] focus:ring-2 focus:ring-[#F5A623]/20"
                          />
                          <button
                            type="button"
                            aria-label="Search address"
                            onClick={() => setShowSuggestions(true)}
                            className="w-11 h-11 rounded-xl bg-[#F5A623]/30 hover:bg-[#F5A623] text-[#c77f0c] hover:text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                          >
                            <Search className="w-4 h-4" />
                          </button>
                        </div>

                        {showSuggestions && filteredZones.length > 0 && (
                          <div className="mt-1.5 rounded-xl border border-gray-200 bg-white shadow-lg overflow-hidden max-h-44 overflow-y-auto">
                            {filteredZones.map((zone) => (
                              <button
                                key={zone.label}
                                type="button"
                                onClick={() => {
                                  setAddressQuery(zone.label)
                                  setSelectedAddress(zone)
                                  setShowSuggestions(false)
                                  setGpsStatus(null)
                                }}
                                className="w-full px-3.5 py-2.5 text-left text-sm hover:bg-[#F7F8FA] flex items-center justify-between gap-2 cursor-pointer"
                              >
                                <span className="flex items-center gap-2 text-gray-800 truncate">
                                  <MapPin className="w-3.5 h-3.5 text-[#F5A623] shrink-0" />
                                  <span className="truncate">{zone.label}</span>
                                </span>
                                <span className="text-xs font-semibold text-gray-500 shrink-0">
                                  {formatPrice(zone.fee)}
                                </span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={handleGeolocate}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5A623] hover:text-[#e09410] cursor-pointer"
                      >
                        <Navigation className="w-3.5 h-3.5" />
                        <span>{t.checkout.locateMe}</span>
                      </button>

                      {gpsStatus && (
                        <p className="text-xs text-gray-500">{gpsStatus}</p>
                      )}

                      {/* Interactive Marrakech Map */}
                      <div className="rounded-xl overflow-hidden border border-gray-200 bg-gray-100 h-44 relative">
                        <iframe
                          title="Carte de livraison Marrakech"
                          src={osmEmbedUrl}
                          className="w-full h-full border-0"
                          loading="lazy"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* VOTRE COMMANDE */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2 px-1">
                  {t.checkout.yourOrder}
                </p>
                <div className="bg-white rounded-2xl p-4 border border-gray-100 space-y-3 shadow-xs">
                  <div className="divide-y divide-gray-100">
                    {items.map((entry) => (
                      <div
                        key={entry.cartKey}
                        className="py-2 first:pt-0 flex items-start justify-between gap-3 text-sm"
                      >
                        <div className="min-w-0">
                          <p className="font-semibold text-gray-900">
                            {entry.quantity}× {entry.item.name}
                          </p>
                          {entry.selectedOptions.length > 0 && (
                            <p className="text-xs text-gray-500 truncate">
                              {entry.selectedOptions
                                .map((o) => o.choiceLabel)
                                .join(", ")}
                            </p>
                          )}
                        </div>
                        <span className="font-semibold text-gray-900 shrink-0">
                          {formatPrice(entry.unitPrice * entry.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-gray-100">
                    <label
                      htmlFor="checkout-comment"
                      className="block text-xs font-semibold text-gray-700 mb-1.5"
                    >
                      {t.checkout.commentLabel}
                    </label>
                    <textarea
                      id="checkout-comment"
                      rows={2}
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder={t.checkout.commentPlaceholder}
                      className="w-full rounded-xl bg-[#F7F8FA] border border-gray-200 px-3.5 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#F5A623]"
                    />
                  </div>
                </div>
              </div>

              {/* MOYEN DE PAIEMENT */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2 px-1">
                  {t.checkout.paymentTitle}
                </p>
                <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-xs">
                  <div className="flex items-center justify-between rounded-xl border border-[#111827] bg-gray-50 px-3.5 py-3">
                    <span className="flex items-center gap-3 text-sm font-semibold text-gray-900">
                      <Banknote className="w-5 h-5 text-[#F5A623]" />
                      {t.checkout.cash}
                    </span>
                    <span className="w-5 h-5 rounded-full border-2 border-[#111827] bg-[#111827] flex items-center justify-center">
                      <span className="w-2 h-2 rounded-full bg-white" />
                    </span>
                  </div>
                </div>
              </div>

              {/* RÉCAPITULATIF */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2 px-1">
                  {t.checkout.summaryTitle}
                </p>
                <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-xs space-y-2 text-sm">
                  <div className="flex items-center justify-between text-gray-600">
                    <span>{t.checkout.subtotal}</span>
                    <span className="font-medium text-gray-900">
                      {formatPrice(subtotal)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-gray-600">
                    <span>{t.checkout.deliveryFee}</span>
                    <span className="font-medium text-gray-900">
                      {deliveryMode === "pickup"
                        ? t.checkout.free
                        : deliveryFee !== null
                          ? formatPrice(deliveryFee)
                          : t.checkout.toCalculate}
                    </span>
                  </div>
                  <div className="pt-2.5 border-t border-gray-100 flex items-center justify-between text-base font-bold text-gray-900">
                    <span>{t.checkout.total}</span>
                    <span>{formatPrice(grandTotal)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky Bottom Submit CTA */}
            <div className="bg-white border-t border-gray-100 p-4 shrink-0">
              <button
                type="button"
                disabled={!canSubmit}
                onClick={handlePlaceOrder}
                className={`w-full py-3.5 rounded-xl text-sm font-semibold transition-colors ${
                  canSubmit
                    ? "bg-[#111827] hover:bg-black text-white cursor-pointer"
                    : "bg-[#E5E7EB] text-gray-500 cursor-not-allowed"
                }`}
              >
                {submitButtonLabel}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
