import { NextRequest, NextResponse } from "next/server"

interface GeocodeResult {
  label: string
  lat: number
  lng: number
}

// Simple bounded in-memory sliding-window rate limiter per IP
const RATE_WINDOW_MS = 60_000
const RATE_MAX_REQUESTS = 20
const MAX_TRACKED_IPS = 500
const ipHits = new Map<string, number[]>()

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  if (ipHits.size > MAX_TRACKED_IPS) {
    ipHits.clear()
  }
  const history = (ipHits.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_WINDOW_MS
  )
  if (history.length >= RATE_MAX_REQUESTS) {
    ipHits.set(ip, history)
    return true
  }
  history.push(now)
  ipHits.set(ip, history)
  return false
}

function isValidMoroccoCoord(lat: number, lng: number): boolean {
  return (
    Number.isFinite(lat) &&
    Number.isFinite(lng) &&
    lat >= 20 &&
    lat <= 37 &&
    lng >= -18 &&
    lng <= 0
  )
}

export async function GET(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "local"

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { results: [], error: "Too many requests" },
      { status: 429 }
    )
  }

  const rawQuery = request.nextUrl.searchParams.get("q") ?? ""
  const sanitized = rawQuery
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 100)

  if (sanitized.length < 2) {
    return NextResponse.json({ results: [] }, { status: 200 })
  }

  const searchQuery = sanitized.toLowerCase().includes("marrakech")
    ? sanitized
    : `${sanitized}, Marrakech`

  const params = new URLSearchParams({
    format: "jsonv2",
    q: searchQuery,
    countrycodes: "ma",
    limit: "5",
    addressdetails: "0",
    viewbox: "-8.15,31.75,-7.85,31.52",
  })

  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?${params.toString()}`,
      {
        headers: {
          "User-Agent": "CuisineMimaMarrakech/1.0 (storefront-checkout)",
          "Accept-Language": "fr,en;q=0.8",
        },
        signal: AbortSignal.timeout(5000),
      }
    )

    if (!res.ok) {
      return NextResponse.json({ results: [] }, { status: 200 })
    }

    const data: unknown = await res.json()
    if (!Array.isArray(data)) {
      return NextResponse.json({ results: [] }, { status: 200 })
    }

    const results: GeocodeResult[] = []
    for (const item of data) {
      if (!item || typeof item !== "object") continue
      const rec = item as Record<string, unknown>
      const lat = Number(rec.lat)
      const lng = Number(rec.lon)
      const displayName =
        typeof rec.display_name === "string"
          ? rec.display_name.split(",").slice(0, 3).join(",").trim()
          : ""

      if (displayName && isValidMoroccoCoord(lat, lng)) {
        results.push({ label: displayName, lat, lng })
      }
    }

    return NextResponse.json(
      { results },
      {
        status: 200,
        headers: {
          "Cache-Control": "public, max-age=300",
        },
      }
    )
  } catch {
    return NextResponse.json({ results: [] }, { status: 200 })
  }
}
