import { Button } from "@/components/ui/button"
import "@/index.css"


export default function Home({ setCurrentSection }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#5B4B8A] via-[#7B5B8A] to-[#8B6B9A] "
    >
      <div className="absolute inset-0 z-0">
        <iframe
          src="https://my.spline.design/motiontrails-mQJiWP02BoJRJj7QScWZ8Yil/"
          frameBorder="0"
          width="100%"
          height="100%"
          className="h-full w-full"
        />
      </div>


      {/* Navigation */}
      <nav className="relative z-10 px-16 py-8">
        <ul className="flex gap-12 text-sm font-bold tracking-wide text-white">
          <li className="cursor-pointer transition-all duration-300 hover:text-red-400 hover:drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]" onClick={() => setCurrentSection('home')}>
            HOME
          </li>
          <li className="cursor-pointer transition-all duration-300 hover:text-red-400 hover:drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]" onClick={() => setCurrentSection('upload')}>
            UPLOAD
          </li>
          <li className="cursor-pointer transition-all duration-300 hover:text-red-400 hover:drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]" onClick={() => setCurrentSection('dashboard')}>
            DASHBOARD
          </li>
        </ul>
      </nav>


      {/* Hero Section */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-80px)] px-16 pt-12">
        <div className="max-w-3xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-red-200/90">AI-POWERED SECURITY:</p>
          <h1 className="mb-8 text-6xl font-bold leading-tight text-white">
            ANALYZE LOGS
            <br />
            DETECT THREATS
            <br />
            PROTECT YOUR SYSTEM
          </h1>
          <p className="mb-12 text-base leading-relaxed text-white/90">Advanced AI-powered log analysis platform that automatically detects and predicts cyber attacks in real-time. Upload your company logs and let our intelligent system identify potential security threats.</p>

          {/* Buttons */}
          <div className="mb-12 flex gap-4 justify-center">
            <Button
              size="lg"
              className="rounded-full bg-white px-8 text-sm font-semibold uppercase tracking-wide text-[#7B6BA8] transition-all duration-300 hover:bg-white/90 hover:shadow-[0_0_20px_rgba(239,68,68,0.8),0_0_40px_rgba(239,68,68,0.5)]"
              onClick={() => setCurrentSection('upload')}
            >
              UPLOAD
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full border-2 border-white bg-transparent px-8 text-sm font-semibold uppercase tracking-wide text-white transition-all duration-300 hover:border-red-400 hover:bg-white/10 hover:text-red-400 hover:shadow-[0_0_20px_rgba(239,68,68,0.8),0_0_40px_rgba(239,68,68,0.5)]"
              onClick={() => setCurrentSection('about')}
            >
              ABOUT
            </Button>
          </div>

          {/* Carousel Dots */}
          <div className="flex gap-3 justify-center">
            <div className="h-2.5 w-2.5 rounded-full bg-red-400 shadow-[0_0_8px_rgba(239,68,68,0.8)]"></div>
            <div className="h-2.5 w-2.5 rounded-full bg-white/40"></div>
            <div className="h-2.5 w-2.5 rounded-full bg-white/40"></div>
            <div className="h-2.5 w-2.5 rounded-full bg-white/40"></div>
            <div className="h-2.5 w-2.5 rounded-full bg-white/40"></div>
          </div>
        </div>
      </div>


    </div>
  )
}
