"use client"

import { useState, useEffect } from "react"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY

      setIsScrolled(currentScrollY > 50)

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false)
      } else {
        setIsVisible(true)
      }

      setLastScrollY(currentScrollY)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [lastScrollY])

  return (
    <header
      className={`
        fixed top-4 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-300 ease-in-out
        ${isVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"}
      `}
    >
      <div
        className={`
          flex items-center justify-center gap-8 px-8 py-3 rounded-2xl border transition-all duration-300
          ${
            isScrolled
              ? "bg-black/90 backdrop-blur-xl border-gray-700/40 shadow-2xl"
              : "bg-black/95 backdrop-blur-lg border-gray-700/30 shadow-lg"
          }
        `}
      >
        <nav className="flex items-center gap-8">
          <a
            href="#home"
            className="relative text-gray-300/80 hover:text-white transition-all duration-300 group px-3 py-1 rounded-lg hover:bg-white/5"
          >
            Home
            <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-primary transition-all duration-200 group-hover:w-4"></span>
          </a>
          <a
            href="#about"
            className="relative text-gray-300/80 hover:text-white transition-all duration-300 group px-3 py-1 rounded-lg hover:bg-white/5"
          >
            About
            <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-primary transition-all duration-200 group-hover:w-4"></span>
          </a>
          <a
            href="#upload"
            className="relative text-gray-300/80 hover:text-white transition-all duration-300 group px-3 py-1 rounded-lg hover:bg-white/5"
          >
            Upload
            <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-primary transition-all duration-200 group-hover:w-4"></span>
          </a>
        </nav>
      </div>
    </header>
  )
}
