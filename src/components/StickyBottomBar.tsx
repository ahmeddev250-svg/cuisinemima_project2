"use client"

import { RESTAURANT_INFO } from "@/data/menu"

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <path d="M9.5 9.5c.3 1.4 1.6 3.1 3.2 4 .5.3 1 .2 1.4-.1l.6-.5c.3-.2.7-.2 1 0l1.1.7c.3.2.4.7.2 1-.5.9-1.5 1.4-2.5 1.2-2.6-.5-5.3-3.1-5.8-5.7-.2-1 .3-2 1.2-2.5.3-.2.8-.1 1 .2l.7 1.1c.2.3.2.7 0 1l-.5.6c-.2.2-.4.6-.2 1z" />
    </svg>
  )
}

export function StickyBottomBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white/95 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 rounded-full overflow-hidden border border-gray-100 shrink-0 bg-white">
            <img
              src={RESTAURANT_INFO.logoImage}
              alt={`Logo de ${RESTAURANT_INFO.name}`}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-gray-900 leading-tight truncate">
              {RESTAURANT_INFO.name}
            </p>
            <p className="text-xs text-gray-500 truncate">
              <span dir="ltr" className="inline-block">
                {RESTAURANT_INFO.phoneFormatted}
              </span>
            </p>
          </div>
        </div>

        <a
          href={RESTAURANT_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white text-sm font-semibold rounded-xl px-4 py-2.5 shadow-sm transition-colors shrink-0"
        >
          <WhatsAppIcon className="w-4 h-4" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  )
}
