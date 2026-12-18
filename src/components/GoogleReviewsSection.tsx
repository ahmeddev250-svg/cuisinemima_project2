"use client"

import { useEffect, useState } from "react"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"
import {
  GOOGLE_RATING_SUMMARY,
  GOOGLE_REVIEWS,
  RESTAURANT_INFO,
} from "@/data/menu"
import { UI_TEXT } from "@/data/translations"
import type { GoogleReview } from "@/types/menu"
import { useLanguage } from "@/context/LanguageContext"

function GoogleLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  )
}

function VerifiedBadge({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true">
      <circle cx="10" cy="10" r="9" fill="#1A73E8" />
      <path
        d="M6.3 10.2l2.4 2.4 5-5.2"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ReviewCard({
  review,
  readMoreLabel,
  readLessLabel,
}: {
  review: GoogleReview
  readMoreLabel: string
  readLessLabel: string
}) {
  const [expanded, setExpanded] = useState(false)
  const isLong = review.text.length > 125
  const initial = review.author.trim().charAt(0).toUpperCase()

  return (
    <article className="bg-white rounded-xl border border-gray-100 shadow-[0_2px_12px_rgba(16,24,40,0.05)] p-5 flex flex-col h-full">
      <div className="flex items-start justify-between gap-2.5">
        <div className="flex items-center gap-3 min-w-0">
          <div
            style={{ backgroundColor: review.avatarColor }}
            className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-base shrink-0"
          >
            {initial}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-gray-900 leading-tight truncate">
              {review.author}
            </p>
            <p className="text-xs text-gray-400 mt-0.5">{review.dateLabel}</p>
          </div>
        </div>
        <GoogleLogo className="w-5 h-5 shrink-0 mt-0.5" />
      </div>

      <div className="mt-3 flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < review.rating
                ? "fill-[#FBBC05] text-[#FBBC05]"
                : "fill-gray-200 text-gray-200"
            }`}
          />
        ))}
        <VerifiedBadge className="w-4 h-4 ml-1 shrink-0" />
      </div>

      <p
        className={`mt-3 text-[13.5px] text-gray-700 leading-relaxed ${
          expanded ? "" : "line-clamp-4"
        }`}
      >
        {review.text}
      </p>

      {isLong && (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="mt-2 self-start text-xs font-medium text-gray-400 hover:text-gray-700 transition-colors cursor-pointer"
        >
          {expanded ? readLessLabel : readMoreLabel}
        </button>
      )}
    </article>
  )
}

export function GoogleReviewsSection() {
  const { lang } = useLanguage()
  const t = UI_TEXT[lang]

  const [startIndex, setStartIndex] = useState(0)
  const [visibleCount, setVisibleCount] = useState(4)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const updateVisible = () => {
      const w = window.innerWidth
      if (w < 640) setVisibleCount(1)
      else if (w < 768) setVisibleCount(2)
      else if (w < 1024) setVisibleCount(3)
      else setVisibleCount(4)
    }
    updateVisible()
    window.addEventListener("resize", updateVisible)
    return () => window.removeEventListener("resize", updateVisible)
  }, [])

  const maxIndex = Math.max(0, GOOGLE_REVIEWS.length - visibleCount)

  useEffect(() => {
    if (startIndex > maxIndex) {
      setStartIndex(maxIndex)
    }
  }, [maxIndex, startIndex])

  useEffect(() => {
    if (paused || maxIndex === 0) return
    const timer = setInterval(() => {
      setStartIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
    }, 4500)
    return () => clearInterval(timer)
  }, [paused, maxIndex])

  const handlePrev = () => {
    setStartIndex((prev) => (prev <= 0 ? maxIndex : prev - 1))
  }

  const handleNext = () => {
    setStartIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
  }

  return (
    <section
      aria-labelledby="google-reviews-heading"
      className="py-12"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2
          id="google-reviews-heading"
          className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-8 tracking-tight"
        >
          {t.reviews.title}
        </h2>

        <div dir="ltr" className="relative">
          <button
            type="button"
            aria-label="Previous review"
            onClick={handlePrev}
            className="absolute -left-2 sm:-left-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white border border-gray-100 shadow-md hover:shadow-lg flex items-center justify-center text-gray-600 hover:text-gray-900 transition cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="overflow-hidden px-1 py-2">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{
                transform: `translate3d(-${
                  (startIndex * 100) / visibleCount
                }%, 0, 0)`,
              }}
            >
              {GOOGLE_REVIEWS.map((review) => (
                <div
                  key={review.id}
                  style={{ width: `${100 / visibleCount}%` }}
                  className="shrink-0 px-2"
                >
                  <ReviewCard
                    review={review}
                    readMoreLabel={t.reviews.readMore}
                    readLessLabel={t.reviews.readLess}
                  />
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            aria-label="Next review"
            onClick={handleNext}
            className="absolute -right-2 sm:-right-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white border border-gray-100 shadow-md hover:shadow-lg flex items-center justify-center text-gray-600 hover:text-gray-900 transition cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-8 flex justify-center">
          <a
            href={RESTAURANT_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3.5 bg-white rounded-2xl shadow-[0_4px_20px_rgba(16,24,40,0.08)] hover:shadow-[0_6px_26px_rgba(16,24,40,0.13)] border border-gray-100 px-5 py-3 transition-shadow"
          >
            <GoogleLogo className="w-8 h-8 shrink-0" />
            <div className="text-left">
              <p className="text-xs font-semibold text-gray-800 leading-none">
                {t.reviews.ratingLabel}
              </p>
              <div className="mt-1 flex items-center gap-1.5">
                <span className="text-lg font-extrabold text-[#F5A623] leading-none">
                  {GOOGLE_RATING_SUMMARY.rating.toFixed(1)}
                </span>
                <span className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-3.5 h-3.5 fill-[#FBBC05] text-[#FBBC05]"
                    />
                  ))}
                </span>
              </div>
              <p className="text-[11px] text-gray-400 mt-1 leading-none">
                {t.reviews.basedOn(GOOGLE_RATING_SUMMARY.reviewCount)}
              </p>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
