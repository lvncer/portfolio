"use client"

import { type MotionValue, motion, useTransform } from "framer-motion"
import { HEADLINE_SIZE_VARS } from "@/components/home/HomeHeader"
import { useChristmasActive } from "@/hooks/useChristmasActive"
import { displayFont } from "@/lib/fonts"

// 最初の画面の LINKS / MORE の下に出す。
// 横長は画像の右の余白に2段、縦長は画像の上に1行
export function MerryChristmas({
  progress,
}: {
  progress: MotionValue<number>
}) {
  const isChristmas = useChristmasActive()
  const opacity = useTransform(progress, [0.05, 0.3], [1, 0])

  if (!isChristmas) return null

  return (
    <motion.p
      style={{ opacity }}
      className={`${displayFont.className} ${HEADLINE_SIZE_VARS} pointer-events-none absolute top-[calc(var(--lines)*var(--fs)*0.92_+_4.75rem)] right-4 whitespace-nowrap text-right text-[length:8.5vw] text-red-600 uppercase leading-[0.92] tracking-[-0.03em] sm:right-8 landscape:text-[length:clamp(1.75rem,calc((50vw_-_24svh_-_4rem)/6.2),8rem)]`}
    >
      <span className="landscape:block">Merry </span>
      <span className="landscape:block">Christmas</span>
    </motion.p>
  )
}
