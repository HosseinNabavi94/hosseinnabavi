"use client"

import { useEffect, useRef } from "react"
import { Quote } from "lucide-react"
import { ScrollBlurText } from "./scroll-blur-text"

const testimonials = [
  {
    quote:
      "پس از استقرار سامانه تشخیص چهره بیومتیک، ثبت تردد کارکنان کاملاً بدون تماس و دقیق شد و صف‌های ورودی حذف شدند.",
    author: "مهندس رضا کاظمی",
    role: "مدیر فناوری اطلاعات، هلدینگ صنعتی",
    initials: "ر ک",
  },
  {
    quote:
      "دقت تطبیق اثر انگشت و سرعت پاسخ‌دهی سامانه واقعاً چشمگیر است. یکپارچه‌سازی با سامانه حضور و غیاب ما هم بدون دردسر انجام شد.",
    author: "سارا احمدی",
    role: "مدیر منابع انسانی، شرکت دانش‌بنیان",
    initials: "س ا",
  },
  {
    quote:
      "مهم‌ترین مزیت برای ما این بود که داده‌های بیومتریک روی سرور داخلی سازمان باقی می‌ماند. این موضوع خیال تیم امنیت ما را راحت کرد.",
    author: "دکتر امیر موسوی",
    role: "مدیر امنیت اطلاعات، بانک",
    initials: "ا م",
  },
  {
    quote:
      "کنترل تردد چندلایه بیومتیک به ما اجازه داد دسترسی به اتاق سرور و انبار را دقیق مدیریت کنیم. گزارش‌های لحظه‌ای فوق‌العاده‌اند.",
    author: "نیلوفر رستمی",
    role: "مدیر عملیات، مجموعه تجاری",
    initials: "ن ر",
  },
  {
    quote:
      "از مشاوره تا نصب و آموزش، تیم پشتیبانی همراه ما بود. استقرار در چند شعبه به‌صورت یکپارچه و سریع انجام شد.",
    author: "مهندس بابک تهرانی",
    role: "مدیر پروژه، فروشگاه زنجیره‌ای",
    initials: "ب ت",
  },
]

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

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
    const scrollContainer = scrollRef.current
    if (!scrollContainer) return
    let animationId: number
    let scrollPosition = 0
    const scrollSpeed = 0.5

    const animate = () => {
      scrollPosition += scrollSpeed
      if (scrollPosition >= scrollContainer.scrollWidth / 2) scrollPosition = 0
      scrollContainer.scrollLeft = scrollPosition
      animationId = requestAnimationFrame(animate)
    }
    animationId = requestAnimationFrame(animate)

    const handleMouseEnter = () => cancelAnimationFrame(animationId)
    const handleMouseLeave = () => {
      animationId = requestAnimationFrame(animate)
    }
    scrollContainer.addEventListener("mouseenter", handleMouseEnter)
    scrollContainer.addEventListener("mouseleave", handleMouseLeave)
    return () => {
      cancelAnimationFrame(animationId)
      scrollContainer.removeEventListener("mouseenter", handleMouseEnter)
      scrollContainer.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [])

  const duplicated = [...testimonials, ...testimonials]

  return (
    <section ref={sectionRef} id="temoignages" className="py-24 bg-background overflow-hidden lg:py-32 lg:pb-0">
      <div className="w-full">
        <div className="text-center mb-16 lg:mb-20 px-6">
          <p className="reveal opacity-0 text-sm font-semibold text-accent mb-4">مشتریان ما</p>
          <ScrollBlurText
            text="سازمان‌هایی که به بیومتیک اعتماد کرده‌اند"
            className="text-3xl md:text-5xl font-extrabold text-foreground text-balance leading-snug"
          />
        </div>

        <div className="reveal opacity-0 animation-delay-400">
          <div ref={scrollRef} className="flex gap-6 overflow-x-hidden" style={{ scrollBehavior: "auto" }} dir="ltr">
            {duplicated.map((t, index) => (
              <div
                key={index}
                dir="rtl"
                className="flex-shrink-0 w-[320px] md:w-[380px] bg-card rounded-2xl p-7 border border-border shadow-lg shadow-primary/5 hover:shadow-xl hover:shadow-primary/10 transition-all duration-500 my-6"
              >
                <Quote className="w-8 h-8 text-accent/40 mb-4" />
                <blockquote className="text-base md:text-lg text-foreground leading-loose mb-6">{t.quote}</blockquote>
                <div className="flex items-center gap-3 pt-4 border-t border-border/60">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-bl from-primary to-secondary text-sm font-bold text-primary-foreground">
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-bold text-sm text-foreground">{t.author}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
