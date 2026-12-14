"use client"

import {
  motion,
  useMotionTemplate,
  useScroll,
  useTransform,
} from "framer-motion"
import Image from "next/image"
import { useRef } from "react"
import { MerryChristmas } from "@/components/christmas/MerryChristmas"
import { HomeHeader } from "@/components/home/HomeHeader"
import { NameMarquee } from "@/components/home/NameMarquee"
import { HERO_IMAGE, HOME_NAME, HOME_PROFILE } from "@/constants/home"
import { useChristmasActive } from "@/hooks/useChristmasActive"

// 1〜2画面目。画像を固定したまま、スクロール量で周りを切り替える
export const Intro = () => {
  const ref = useRef<HTMLElement>(null)
  const isChristmas = useChristmasActive()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  })

  const marqueeOpacity = useTransform(scrollYProgress, [0.2, 0.5], [1, 0])
  // 拡大率と持ち上げ量は画面幅で変えるので CSS 変数から読む
  const move = useTransform(scrollYProgress, [0, 0.5], [0, 1])
  const imageScale = useMotionTemplate`calc(1 + (var(--zoom) - 1) * ${move})`
  const imageY = useMotionTemplate`calc(var(--lift) * -${move})`
  const detailsOpacity = useTransform(scrollYProgress, [0.45, 0.65], [0, 1])
  const detailsY = useTransform(scrollYProgress, [0.45, 0.65], [24, 0])

  return (
    <>
      <HomeHeader progress={scrollYProgress} />

      <section ref={ref} className="relative h-[250svh]">
        <div className="sticky top-0 h-svh overflow-hidden">
          <motion.div
            style={{ opacity: marqueeOpacity }}
            className="absolute inset-x-0 bottom-[48svh] sm:bottom-[14svh]"
          >
            <NameMarquee />
          </motion.div>

          <MerryChristmas progress={scrollYProgress} />

          <motion.div
            style={{ scale: imageScale, y: imageY }}
            className={`absolute inset-x-0 mx-auto aspect-[3/4] w-[min(90vw,48svh)] origin-bottom [--lift:20svh] [--zoom:1.08] lg:[--lift:0px] lg:[--zoom:1.25] ${
              HERO_IMAGE.cutout ? "bottom-0" : "bottom-6"
            }`}
          >
            <Image
              src={HERO_IMAGE.src}
              alt={HOME_NAME}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 60vh"
              className={
                HERO_IMAGE.cutout
                  ? "object-contain object-bottom"
                  : "rounded-3xl object-cover object-[30%_50%]"
              }
            />
          </motion.div>

          <motion.div
            style={{ opacity: detailsOpacity, y: detailsY }}
            // クリスマス中は右下のツリーと本文が重ならないように右を空ける
            className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-white via-white/90 to-transparent px-4 pb-6 pt-16 lg:inset-x-auto lg:bottom-10 lg:left-8 lg:max-w-[calc(50vw_-_30svh_-_4rem)] lg:bg-none lg:p-0 ${
              isChristmas ? "max-lg:pr-20 [word-break:auto-phrase]" : ""
            }`}
          >
            <h2 className="sr-only">{HOME_NAME}</h2>
            <p
              className={`text-2xl font-bold text-neutral-950 lg:text-[length:clamp(1.25rem,1.8vw,2.25rem)] ${
                isChristmas ? "max-lg:text-[length:min(5.4vw,1.5rem)]" : ""
              }`}
            >
              {HOME_PROFILE.school}
            </p>
            <p className="mt-1 text-lg font-medium text-neutral-800 lg:mt-2 lg:text-[length:clamp(1rem,1.2vw,1.5rem)]">
              {HOME_PROFILE.department}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-neutral-600 xl:mt-6 xl:text-base">
              {HOME_PROFILE.interests}
            </p>
            <p className="text-sm leading-relaxed text-neutral-600 xl:text-base">
              {HOME_PROFILE.certifications}
            </p>
          </motion.div>
        </div>
      </section>
    </>
  )
}
