import Image from "next/image"
import { CAPABILITY, CAPABILITY_IMAGE } from "@/constants/home"
import { displayFont } from "@/lib/fonts"

export const CapabilitySection = () => {
  return (
    <section className="px-4 py-24 text-center sm:py-32">
      <h2
        className={`${displayFont.className} text-[length:clamp(3rem,7vw,7rem)] leading-none tracking-[-0.04em] text-neutral-950`}
      >
        {CAPABILITY.title}
      </h2>
      <p className="mx-auto mt-8 max-w-xl leading-loose text-neutral-600 sm:text-lg">
        {CAPABILITY.body}
      </p>

      <div className="relative mx-auto mt-12 aspect-video max-w-4xl">
        {CAPABILITY_IMAGE ? (
          <Image
            src={CAPABILITY_IMAGE}
            alt={CAPABILITY.title}
            fill
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-contain"
          />
        ) : (
          <div className="flex h-full items-center justify-center rounded-3xl border-2 border-dashed border-neutral-300 text-sm text-neutral-400">
            IMAGE
          </div>
        )}
      </div>
    </section>
  )
}
