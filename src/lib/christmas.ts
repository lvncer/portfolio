export const CHRISTMAS_START = new Date("2026-12-14T00:00:00+09:00")
// 12/31 いっぱいまで表示する
export const CHRISTMAS_END = new Date("2027-01-01T00:00:00+09:00")

export function isChristmasActive(now: Date = new Date()): boolean {
  const t = now.getTime()
  return t >= CHRISTMAS_START.getTime() && t < CHRISTMAS_END.getTime()
}
