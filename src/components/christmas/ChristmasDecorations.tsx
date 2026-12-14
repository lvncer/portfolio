"use client"

import Image from "next/image"
import PixelSnow from "@/components/PixelSnow"
import { CHRISTMAS_TREE_IMAGE } from "@/constants/home"
import { useChristmasActive } from "@/hooks/useChristmasActive"

// トップページだけに出す。雪は最前面、ツリーは右下に固定
export function ChristmasDecorations() {
  const isChristmas = useChristmasActive()

  if (!isChristmas) return null

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[60]"
      >
        <PixelSnow
          lightMode
          color="#5fb0f0"
          density={0.12}
          speed={0.8}
          dpr={undefined}
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none fixed right-0 bottom-0 z-40 aspect-[3/4] h-[24svh] select-none portrait:h-[10svh] lg:h-[30svh]"
      >
        {CHRISTMAS_TREE_IMAGE ? (
          <Image
            src={CHRISTMAS_TREE_IMAGE}
            alt=""
            fill
            sizes="30vh"
            className="object-contain object-bottom"
          />
        ) : (
          <div className="absolute inset-2 flex items-center justify-center rounded-2xl border-2 border-dashed border-neutral-300 bg-white/70 text-sm text-neutral-400">
            TREE
          </div>
        )}
      </div>
    </>
  )
}
