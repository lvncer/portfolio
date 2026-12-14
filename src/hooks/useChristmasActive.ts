"use client"

import { useEffect, useState } from "react"
import { isChristmasActive } from "@/lib/christmas"

// ?christmas=on / off で期間外でも確認できる
export function useChristmasActive(): boolean {
  const [active, setActive] = useState(false)

  useEffect(() => {
    const override = new URLSearchParams(window.location.search).get(
      "christmas"
    )
    if (override === "on") {
      setActive(true)
      return
    }
    if (override === "off") {
      setActive(false)
      return
    }
    setActive(isChristmasActive())
  }, [])

  return active
}
