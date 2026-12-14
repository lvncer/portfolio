import { ArrowRight } from "lucide-react"
import { SOCIAL_LINKS } from "@/constants/social-links"

export const SocialLinks = () => {
  return (
    <div
      className="relative py-2 pb-12 overflow-hidden scroll-mt-32"
      id="contact"
    >
      <div className="relative z-10 container mx-auto px-4">
        <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 gap-16 lg:gap-24 items-center max-w-6xl mx-auto">
          {/* Right side - Social links */}
          <div className="space-y-2">
            {SOCIAL_LINKS.map((link) => (
              <div key={link.title}>
                <div className="relative">
                  <div className="rounded-xl p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="bg-neutral-100 rounded-lg p-3">
                          <link.icon className="h-6 w-6 text-neutral-800" />
                        </div>
                        <div>
                          <div className="text-lg font-light text-neutral-950">
                            {link.title}
                          </div>
                          <div className="text-sm text-neutral-500 font-light">
                            {link.description}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="w-5 h-5 text-neutral-400" />
                    </div>
                  </div>

                  {link.isExternalLink && (
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute inset-0 z-10"
                      aria-label={`Visit ${link.title}`}
                    >
                      <span className="sr-only">{link.title}</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Left side - Simple text */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h2 className="text-5xl md:text-6xl font-light tracking-tighter text-neutral-950">
                Connect
              </h2>
              <p className="text-xl md:text-2xl text-neutral-600 font-light leading-relaxed max-w-lg">
                Let&apos;s build something amazing together.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
