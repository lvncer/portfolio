"use client"

import { Github } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

export default function Footer() {
  const isHome = usePathname() === "/"

  return (
    <footer className="relative overflow-hidden">
      <div
        className={cn(
          "relative z-10 border-t",
          isHome ? "bg-white border-neutral-200" : "bg-black border-border/40"
        )}
      >
        <div className="container mx-auto px-4 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <p
                className={cn(
                  "text-sm font-light",
                  isHome ? "text-neutral-500" : "text-muted-foreground"
                )}
              >
                © 2025-2026 lvncer.
              </p>
            </div>

            <div className="flex items-center gap-6">
              <Link
                href="https://github.com/lvncer/portfolio"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-gray-400/20 to-gray-600/20 rounded-xl blur-lg group-hover:blur-xl transition-all duration-700 opacity-0 group-hover:opacity-100" />
                <div
                  className={cn(
                    "relative backdrop-blur-sm p-3 rounded-xl transition-all duration-500 group-hover:scale-110",
                    isHome
                      ? "bg-neutral-100 hover:bg-neutral-200"
                      : "bg-accent/30 hover:bg-accent/50"
                  )}
                >
                  <Github
                    className={cn(
                      "h-6 w-6 transition-colors duration-300",
                      isHome
                        ? "text-neutral-800"
                        : "text-muted-foreground group-hover:text-foreground"
                    )}
                  />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
