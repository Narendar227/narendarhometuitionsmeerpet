'use client'

import { useEffect, useState } from 'react'
import { WHATSAPP_URL } from './site-data'

export function FloatingButtons() {
  const [overlapsContent, setOverlapsContent] = useState(false)

  useEffect(() => {
    let frame = 0

    const checkOverlap = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const button = document.querySelector<HTMLElement>('[data-floating-whatsapp]')
        if (!button) return

        const buttonRect = button.getBoundingClientRect()
        const controls = document.querySelectorAll<HTMLElement>(
          'input:not([type="hidden"]), textarea, select, button, a[href], [role="button"]',
        )
        const overlaps = Array.from(controls).some((control) => {
          if (control === button || button.contains(control)) return false
          const rect = control.getBoundingClientRect()
          return (
            rect.width > 0 &&
            rect.height > 0 &&
            rect.left < buttonRect.right &&
            rect.right > buttonRect.left &&
            rect.top < buttonRect.bottom &&
            rect.bottom > buttonRect.top
          )
        })

        setOverlapsContent(overlaps)
      })
    }

    checkOverlap()
    window.addEventListener('scroll', checkOverlap, { passive: true })
    window.addEventListener('resize', checkOverlap)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', checkOverlap)
      window.removeEventListener('resize', checkOverlap)
    }
  }, [])

  return (
    <div className="fixed bottom-5 right-4 z-50 flex flex-col gap-3 sm:bottom-6 sm:right-6">
      <a
        data-floating-whatsapp
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        aria-hidden={overlapsContent}
        tabIndex={overlapsContent ? -1 : undefined}
        className={`flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-[opacity,transform] hover:scale-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40 ${overlapsContent ? 'invisible pointer-events-none opacity-0' : 'visible opacity-100'}`}
      >
        <svg aria-hidden="true" viewBox="0 0 32 32" className="size-7 fill-none stroke-current stroke-[2.2]" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 3.5a12.2 12.2 0 0 0-10.4 18.6L4.1 28l6.1-1.6A12.2 12.2 0 1 0 16 3.5Z" />
          <path d="M12.2 10.5c.3-.7.7-.7 1-.7h.7c.3 0 .6.1.8.6l1 2.4c.1.3.1.6-.1.9l-.8 1c-.2.2-.2.5 0 .8.6 1 1.5 1.9 2.5 2.5.3.2.6.2.8 0l1-.8c.3-.2.6-.3.9-.1l2.4 1c.5.2.6.5.6.8v.7c0 .3 0 .7-.7 1-1 .5-2.2.7-3.4.4-2-.5-4.2-1.9-5.9-3.6-1.7-1.7-3.1-3.9-3.6-5.9-.3-1.2-.1-2.4.4-3.4Z" />
        </svg>
      </a>
    </div>
  )
}
