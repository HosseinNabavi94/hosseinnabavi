"use client"

import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ShieldCheck, Lock, Zap } from "lucide-react"

const pillars = [
  { icon: Lock, title: "حریم خصوصی", text: "نگهداری داده روی زیرساخت داخلی" },
  { icon: Zap, title: "سرعت بالا", text: "پردازش زیر ۳۰۰ میلی‌ثانیه" },
  { icon: ShieldCheck, title: "اعتماد", text: "مقاوم در برابر جعل و تقلب" },
]

export function MissionSection() {
  const sectionRef = useRef<HTMLElement>(null)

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

  return (
    <section ref={sectionRef} id="mission" className="py-24 lg:py-32 px-6">
      <div className="relative max-w-7xl mx-auto rounded-[40px] overflow-hidden">
        {/* Branded gradient panel (replaces mismatched nature photo) */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_15%_0%,oklch(0.32_0.11_264)_0%,oklch(0.18_0.05_262)_50%,oklch(0.13_0.03_262)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(oklch(1_0_0/0.04)_1px,transparent_1px),linear-gradient(90deg,oklch(1_0_0/0.04)_1px,transparent_1px)] bg-[size:44px_44px]" />
        </div>

        <div className="relative px-7 lg:px-14 py-16 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Pillars */}
            <div className="reveal opacity-0 order-2 lg:order-1 grid gap-4">
              {pillars.map((p) => {
                const Icon = p.icon
                return (
                  <div
                    key={p.title}
                    className="flex items-center gap-4 rounded-2xl border border-background/15 bg-background/5 backdrop-blur-sm p-5"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/20 text-accent">
                      <Icon className="h-6 w-6" />
                    </span>
                    <div>
                      <div className="font-bold text-background">{p.title}</div>
                      <div className="text-sm text-background/70">{p.text}</div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Content */}
            <div className="order-1 lg:order-2">
              <p className="reveal opacity-0 text-sm font-semibold text-accent mb-4">چشم‌انداز ما</p>
              <h2 className="reveal opacity-0 animation-delay-200 text-3xl md:text-4xl lg:text-5xl font-extrabold text-background text-balance mb-8 leading-snug">
                امنیت هوشمند، در دسترس هر سازمان ایرانی
              </h2>
              <div className="reveal opacity-0 animation-delay-400 space-y-5 text-background/85 leading-loose">
                <p>
                  در بیومتیک باور داریم که فناوری احراز هویت پیشرفته نباید پیچیده یا وابسته به سرویس‌های خارجی باشد.
                  ماموریت ما ساختن سامانه‌هایی است که هم دقیق و قابل اعتماد باشند و هم به‌سادگی در هر سازمانی مستقر شوند.
                </p>
                <p>
                  هر راهکار ما حاصل همکاری نزدیک متخصصان هوش مصنوعی، امنیت و تجربه کاربری است؛ تا امنیت سازمان شما بدون
                  دغدغه و با اطمینان کامل تامین شود.
                </p>
              </div>
              <div className="reveal opacity-0 animation-delay-600 mt-10">
                <Button
                  size="lg"
                  className="bg-background text-foreground hover:bg-background/90 rounded-full px-8 font-semibold group"
                >
                  آشنایی بیشتر با بیومتیک
                  <ArrowLeft className="me-2 w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
