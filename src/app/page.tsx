import { ChristmasDecorations } from "@/components/christmas/ChristmasDecorations"
import { CapabilitySection } from "@/components/home/CapabilitySection"
import { Intro } from "@/components/home/Intro"
import { SocialLinks } from "@/components/home/SocialLinks"

export default function Home() {
  return (
    // data-page は globals.css の白背景指定に使う
    <div data-page="home" className="bg-white text-neutral-950">
      <Intro />
      <CapabilitySection />
      <SocialLinks />
      <ChristmasDecorations />
    </div>
  )
}
