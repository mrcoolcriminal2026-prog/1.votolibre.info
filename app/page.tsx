"use client"

import { Smartphone, Settings, User, Menu, X } from "lucide-react"
import { useState } from "react"

export default function VotoLibreLanding() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen text-white relative overflow-hidden">
      {/* Full Background Image */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1-oi2a6uj2Kk99kaS9MK2a7BxbYm3QwQ.png')",
          backgroundPosition: "center",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* Gradient Overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a1628]/95 via-[#0a1628]/80 to-transparent md:from-[#0a1628]/90 md:via-[#0a1628]/60 md:to-transparent" />
      
      {/* Mobile overlay - stronger on small screens */}
      <div className="absolute inset-0 bg-[#0a1628]/50 md:hidden" />

      {/* Content Container */}
      <div className="relative z-10">
        {/* Header */}
        <header className="flex items-center justify-between px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-4 md:py-6">
          {/* Logo */}
          <div className="flex items-center">
            <div className="relative leading-none">
              <span className="text-xl sm:text-2xl md:text-3xl font-bold text-[#d4a528] italic tracking-tight">Voto</span>
              <span className="text-xl sm:text-2xl md:text-3xl font-bold text-[#d4a528] italic block -mt-1 tracking-tight">Libre</span>
            </div>
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5 md:w-7 md:h-7 text-[#d4a528] ml-0.5"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
            </svg>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-6">
            <a href="#" className="text-[#d4a528] font-medium border-b-2 border-[#d4a528] pb-0.5 text-sm whitespace-nowrap">
              Inicio
            </a>
            <a href="#" className="text-white/80 hover:text-white transition-colors text-sm whitespace-nowrap">
              ¿Qué es Voto Libre?
            </a>
            <a href="#" className="text-white/80 hover:text-white transition-colors text-sm whitespace-nowrap">
              Usar la App
            </a>
            <a href="#" className="text-white/80 hover:text-white transition-colors text-sm whitespace-nowrap">
              Sé Guardián del Voto
            </a>
            <a href="#" className="text-white/80 hover:text-white transition-colors text-sm whitespace-nowrap">
              Procesos Realizados
            </a>
            <a href="#" className="text-white/80 hover:text-white transition-colors text-sm whitespace-nowrap">
              Preguntas Frecuentes
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-white z-50"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Desktop CTA Button */}
          <button className="hidden lg:block bg-[#dc2626] hover:bg-[#b91c1c] text-white px-6 xl:px-8 py-2.5 xl:py-3 rounded-lg font-medium transition-colors text-sm">
            Usar la App
          </button>
        </header>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 top-0 bg-[#0a1628]/98 backdrop-blur-md z-40">
            <nav className="flex flex-col px-6 pt-24 pb-8 h-full">
              <a 
                href="#" 
                className="text-[#d4a528] font-medium py-4 border-b border-white/10 text-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                Inicio
              </a>
              <a 
                href="#" 
                className="text-white/90 hover:text-white transition-colors py-4 border-b border-white/10 text-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                ¿Qué es Voto Libre?
              </a>
              <a 
                href="#" 
                className="text-white/90 hover:text-white transition-colors py-4 border-b border-white/10 text-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                Usar la App
              </a>
              <a 
                href="#" 
                className="text-white/90 hover:text-white transition-colors py-4 border-b border-white/10 text-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                Sé Guardián del Voto
              </a>
              <a 
                href="#" 
                className="text-white/90 hover:text-white transition-colors py-4 border-b border-white/10 text-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                Procesos Realizados
              </a>
              <a 
                href="#" 
                className="text-white/90 hover:text-white transition-colors py-4 border-b border-white/10 text-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                Preguntas Frecuentes
              </a>
              <button 
                className="mt-6 bg-[#dc2626] hover:bg-[#b91c1c] text-white px-6 py-4 rounded-lg font-medium transition-colors text-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                Usar la App
              </button>
            </nav>
          </div>
        )}

        {/* Hero Section */}
        <main className="px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 pt-12 sm:pt-16 md:pt-20 lg:pt-24 xl:pt-32 pb-8 sm:pb-12 md:pb-16 min-h-[calc(100vh-80px)] flex flex-col justify-center">
          <div className="max-w-lg lg:max-w-xl">
            {/* Main Title */}
            <h1 className="text-[4rem] sm:text-[5rem] md:text-[6rem] lg:text-[7rem] xl:text-[8rem] font-bold text-[#d4a528] italic leading-[0.85] mb-4 sm:mb-6 md:mb-8">
              Voto
              <br />
              Libre
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg md:text-xl text-white/90 mb-6 sm:mb-8 leading-relaxed max-w-md">
              Herramienta{" "}
              <span className="text-[#d4a528] font-medium">ciudadana, neutral</span> y
              <br />
              <span className="text-[#d4a528] font-medium">no partidaria</span> para{" "}
              <span className="text-[#d4a528] font-medium">vigilar, registrar</span>
              <br />
              y <span className="text-[#d4a528] font-medium">proteger</span> el proceso electoral.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
              <button className="flex items-center justify-center gap-3 bg-[#dc2626] hover:bg-[#b91c1c] text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-lg font-medium transition-colors text-base">
                <Smartphone className="w-5 h-5" />
                Usar la App
              </button>
              <button className="flex items-center justify-center gap-3 bg-transparent border-2 border-white/30 hover:bg-white/10 hover:border-white/50 text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-medium transition-colors text-base">
                <Settings className="w-5 h-5" />
                Cómo funciona
              </button>
            </div>

            {/* Register Link */}
            <a
              href="#"
              className="inline-flex items-center gap-2 text-white/80 hover:text-white underline underline-offset-4 decoration-white/50 hover:decoration-white transition-colors text-sm sm:text-base"
            >
              <User className="w-4 h-4" />
              Accede al registro aquí
            </a>
          </div>
        </main>
      </div>
    </div>
  )
}
