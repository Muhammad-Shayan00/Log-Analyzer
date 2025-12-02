import { Button } from "./ui/button"
import { ArrowRight } from "lucide-react"
import { ParticleTextEffect } from "./particle-text-effect"
import { InfiniteSlider } from "./ui/infinite-slider"
import { ProgressiveBlur } from "./ui/progressive-blur"
import { Header } from "./header"
export function HeroSection({ setCurrentSection }) {
  return (
    <section className="relative overflow-hidden min-h-screen flex flex-col justify-between bg-black">
      {/* <Header /> */}
      <ParticleTextEffect words={["CYBER", "AI", "GUARD", "CYBER"]} />
      
       <div className="absolute inset-0 flex flex-col items-center justify-center z-20 pt-80">
        <div className="max-w-3xl text-center">
          {/* <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 text-balance">
            Jab sb aapki le rahe ho to <span className="text-gray-300">aap bhi khuch lelo</span>
          </h2> */}

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white hover:bg-gray-200 text-black group">
              About us
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
             <Button size="lg" variant="outline" className="border-gray-600 text-white hover:bg-gray-800 bg-transparent" onClick={() => setCurrentSection('upload')}>
               Upload
             </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
