"use client"

import {
  type MotionValue,
  motion,
  useMotionTemplate,
  useTransform,
} from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { HOME_HEADLINE } from "@/constants/home"
import { NAV_ITEMS } from "@/constants/nav-items"
import { displayFont } from "@/lib/fonts"

const scrollToContact = () => {
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" })
}

const MoreMenu = () => {
  const [isOpen, setIsOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  // メニュー外のクリックと Esc で閉じる
  useEffect(() => {
    if (!isOpen) return

    const handlePointerDown = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) setIsOpen(false)
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false)
    }

    document.addEventListener("pointerdown", handlePointerDown)
    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [isOpen])

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        className="flex h-10 cursor-pointer items-center gap-1 rounded-full bg-neutral-950 px-5 text-sm font-bold text-white transition-colors hover:bg-neutral-700"
      >
        MORE
        <ArrowUpRight className="h-4 w-4" />
      </button>

      {isOpen && (
        <nav className="absolute right-0 top-12 w-44 rounded-2xl border border-neutral-200 bg-white p-2 shadow-xl">
          {NAV_ITEMS.filter(({ path }) => path !== "/").map(
            ({ path, label }) => (
              <Link
                key={path}
                href={path}
                className="block rounded-xl px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950"
              >
                {label}
              </Link>
            )
          )}
        </nav>
      )}
    </div>
  )
}

// 大見出しの文字サイズと行数。見出しの下に何か置くときにも使う
export const HEADLINE_SIZE_VARS =
  "[--fs:12vw] [--lines:4] sm:[--fs:min(7.2vw,17svh)] sm:[--lines:2]"

// 大見出しがスクロールに合わせて縮み、ヘッダーのロゴに入れ替わる
export const HomeHeader = ({ progress }: { progress: MotionValue<number> }) => {
  const headlineScale = useTransform(progress, [0, 0.4], [1, 0.08])
  const headlineOpacity = useTransform(progress, [0.15, 0.32], [1, 0])
  const headerOpacity = useTransform(progress, [0.3, 0.42], [0, 1])
  const logoVisibility = useTransform(headerOpacity, (value) =>
    value > 0 ? "visible" : "hidden"
  )
  // LINKS / MORE は見出しの下から右上へ移動する
  const rest = useTransform(progress, [0, 0.4], [1, 0])
  const actionsY = useMotionTemplate`calc(var(--drop) * ${rest})`

  return (
    <header
      className={`${HEADLINE_SIZE_VARS} pointer-events-none fixed inset-x-0 top-0 z-50 [--drop:calc(var(--lines)*var(--fs)*0.92_+_1rem)]`}
    >
      <motion.div
        style={{ opacity: headerOpacity }}
        className="absolute inset-x-0 top-0 h-16 border-b border-neutral-100 bg-white/90 backdrop-blur"
      />

      <motion.h1
        style={{ scale: headlineScale, opacity: headlineOpacity }}
        className={`${displayFont.className} absolute left-4 top-4 origin-top-left whitespace-nowrap text-[length:var(--fs)] uppercase leading-[0.92] tracking-[-0.04em] text-neutral-950 sm:left-8 sm:top-6`}
      >
        {HOME_HEADLINE.map((line) => (
          <span key={line.join(" ")} className="block">
            {line.map((part) => (
              <span key={part} className="block sm:inline">
                {part}{" "}
              </span>
            ))}
          </span>
        ))}
      </motion.h1>

      <motion.button
        type="button"
        onClick={scrollToTop}
        style={{ opacity: headerOpacity, visibility: logoVisibility }}
        className={`${displayFont.className} pointer-events-auto absolute left-4 top-3 h-10 cursor-pointer text-2xl tracking-tight text-neutral-950 sm:left-8`}
      >
        lvncer
      </motion.button>

      <motion.div
        style={{ y: actionsY }}
        className="pointer-events-auto absolute right-4 top-3 flex items-center gap-5 sm:right-8"
      >
        <button
          type="button"
          onClick={scrollToContact}
          className="h-10 cursor-pointer text-sm font-bold text-neutral-950 hover:text-neutral-500"
        >
          LINKS
        </button>
        <MoreMenu />
      </motion.div>
    </header>
  )
}
