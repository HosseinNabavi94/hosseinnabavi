"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ShieldCheck, ScanFace } from "lucide-react"
import { AnimatedText } from "@/components/animated-text"

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("animate-fade-up")
        })
      },
      { threshold: 0.1 },
    )
    const elements = sectionRef.current?.querySelectorAll(".reveal")
    elements?.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return
      const sectionHeight = sectionRef.current.offsetHeight
      const progress = Math.min(window.scrollY / (sectionHeight * 0.5), 1)
      setScrollProgress(progress)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scale = 1 - scrollProgress * 0.04
  const borderRadius = scrollProgress * 28

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center overflow-hidden pt-24">
      {/* Abstract biometric backdrop (replaces mismatched stock photo) */}
      <div
        className="absolute inset-3 lg:inset-5 overflow-hidden transition-transform duration-100 animate-zoom-in"
        style={{ transform: `scale(${scale})`, borderRadius: `${borderRadius}px` }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_80%_0%,oklch(0.30_0.10_264)_0%,oklch(0.18_0.05_262)_45%,oklch(0.13_0.03_262)_100%)]" />

        {/* Fingerprint + grid signature motif */}
        <svg
          className="absolute -bottom-10 -start-10 h-[120%] w-auto opacity-[0.13] text-accent"
          viewBox="0 0 400 400"
          fill="none"
          aria-hidden="true"
        >
          {Array.from({ length: 9 }).map((_, i) => (
            <circle
              key={i}
              cx="200"
              cy="200"
              r={28 + i * 20}
              stroke="currentColor"
              strokeWidth="2.5"
              strokeDasharray={`${120 + i * 30} ${40 + i * 10}`}
            />
          ))}
        </svg>
        <div className="absolute inset-0 bg-[linear-gradient(oklch(1_0_0/0.05)_1px,transparent_1px),linear-gradient(90deg,oklch(1_0_0/0.05)_1px,transparent_1px)] bg-[size:46px_46px]" />

        {/* Scan sweep (signature animation) */}
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-accent/40 to-transparent blur-md animate-scan" />

        {/* Readability gradient — dark on the right (start side in RTL) */}
        <div className="absolute inset-0 bg-gradient-to-l from-foreground/0 via-foreground/30 to-foreground/70" />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-32 w-full">
        <div className="max-w-2xl">
          <p className="reveal opacity-0 inline-flex items-center gap-2 text-sm font-semibold text-accent mb-6">
            <ShieldCheck className="h-4 w-4" />
            فناوری احراز هویت بیومتریک
          </p>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.45] text-background text-balance mb-7">
            <AnimatedText text="هویت‌ها را" delay={0.2} />
            <br />
            <span className="text-accent">
              <AnimatedText text="ایمن و هوشمند بشناسید" delay={0.5} />
            </span>
          </h1>

          <p className="reveal opacity-0 animation-delay-400 text-lg text-background/85 leading-loose mb-10">
            بیومتیک با تکیه بر هوش مصنوعی، سامانه‌های تشخیص چهره، اثر انگشت و کنترل تردد را برای سازمان‌های ایرانی فراهم
            می‌کند؛ دقیق، سریع و کاملاً قابل اعتماد.
          </p>

          <div className="reveal opacity-0 animation-delay-600 flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="rounded-full px-8 py-6 text-base font-semibold group">
              درخواست دموی رایگان
              <ArrowLeft className="me-2 w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full px-8 py-6 text-base font-semibold border-background/30 text-background bg-background/5 hover:bg-background/15 backdrop-blur-sm"
            >
              <ScanFace className="me-2 w-4 h-4" />
              مشاهده محصولات
            </Button>
          </div>

          {/* Trust strip */}
          <div className="reveal opacity-0 animation-delay-600 mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-background/70">
            <span>دقت تشخیص ۹۹٫۹٪</span>
            <span className="hidden sm:inline h-1 w-1 rounded-full bg-background/40" />
            <span>پردازش زیر ۳۰۰ میلی‌ثانیه</span>
            <span className="hidden sm:inline h-1 w-1 rounded-full bg-background/40" />
            <span>داده‌ها روی سرور داخلی</span>
          </div>
        </div>
      </div>
    </section>
  )
}
