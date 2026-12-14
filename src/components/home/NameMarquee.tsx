import { HOME_NAME } from "@/constants/home"
import { displayFont } from "@/lib/fonts"

// 名前を右から左へ無限ループさせる。前半と後半が同じ並びなので継ぎ目が出ない
export const NameMarquee = () => {
  return (
    <div
      aria-hidden="true"
      className={`${displayFont.className} animate-marquee flex w-max select-none whitespace-nowrap text-[length:min(30svh,40vw)] leading-none tracking-[-0.03em] text-neutral-200`}
    >
      {["first", "second"].map((half) => (
        <div key={half} className="flex">
          <span className="pr-[0.4em]">{HOME_NAME}</span>
          <span className="pr-[0.4em]">{HOME_NAME}</span>
        </div>
      ))}
    </div>
  )
}
