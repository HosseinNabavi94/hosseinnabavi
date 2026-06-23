"use client"

import { useEffect, useRef, useState } from "react"
import { Cpu, Gauge, Building2, Users } from "lucide-react"
import { ScrollBlurText } from "./scroll-blur-text"

const toFa = (s: string | number) => String(s).replace(/[0-9]/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d])

const stats = [
  { icon: Gauge, value: "99", suffix: "٪", label: "دقت تشخیص هویت" },
  { icon: Building2, value: "500", suffix: "+", label: "سازمان و کسب‌وکار" },
  { icon: Users, value: "250", suffix: "هزار+", label: "کاربر فعال روزانه" },
  { icon: Cpu, value: "12", suffix: "+", label: "سال تجربه فنی" },
]

const principles = [
  {
    number: "۰۱",
    title: "پژوهش و توسعه بومی",
    description:
      "مدل‌های بینایی ماشین ما به‌صورت داخلی آموزش و بهینه‌سازی می‌شوند تا با شرایط واقعی و چهره‌های ایرانی بالاترین دقت را داشته باشند.",
  },
  {
    number: "۰۲",
    title: "حفاظت از داده‌ها",
    description:
      "تمام داده‌های بیومتریک به‌صورت رمزنگاری‌شده و روی زیرساخت داخلی سازمان ذخیره می‌شوند؛ بدون وابستگی به سرویس‌های خارجی.",
  },
  {
    number: "۰۳",
    title: "استقرار و پشتیبانی",
    description:
      "از نصب و یکپارچه‌سازی با سامانه‌های موجود تا پشتیبانی فنی مستمر، تیم ما در کنار شماست تا استقرار بدون دغدغه باشد.",
  },
]

export function ScienceSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [animatedValues, setAnimatedValues] = useState<{ [key: string]: number }>({})
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-up")
            if (!hasAnimated) {
              setHasAnimated(true)
              stats.forEach((stat) => animateCounter(stat.value, stat.label))
            }
          }
        })
      },
      { threshold: 0.1 },
    )
    const elements = sectionRef.current?.querySelectorAll(".reveal")
    elements?.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [hasAnimated])

  const animateCounter = (value: string, label: string) => {
    const numericValue = Number.parseInt(value.replace(/[^0-9]/g, ""))
    const duration = 1800
    const steps = 60
    const increment = numericValue / steps
    let currentStep = 0
    const timer = setInterval(() => {
      currentStep++
      const currentValue = Math.min(Math.round(increment * currentStep), numericValue)
      setAnimatedValues((prev) => ({ ...prev, [label]: currentValue }))
      if (currentStep >= steps) clearInterval(timer)
    }, duration / steps)
  }

  return (
    <section ref={sectionRef} id="science" className="py-24 lg:py-32 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 lg:mb-20">
          <p className="reveal opacity-0 text-sm font-semibold text-accent mb-4">فناوری ما</p>
          <ScrollBlurText
            text="هوش مصنوعی در خدمت امنیت سازمان شما"
            className="text-3xl md:text-5xl font-extrabold text-primary-foreground text-balance mb-6 leading-snug"
          />
          <p className="reveal opacity-0 animation-delay-400 text-lg text-primary-foreground/80 max-w-2xl mx-auto leading-loose">
            ترکیبی از یادگیری عمیق، پردازش لحظه‌ای و رمزنگاری قدرتمند، تا احراز هویتی دقیق و قابل اعتماد را تجربه کنید.
          </p>
        </div>

        {/* Stats */}
        <div className="reveal opacity-0 animation-delay-400 grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat) => {
            const Icon = stat.icon
            const current = animatedValues[stat.label]
            return (
              <div key={stat.label} className="text-center">
                <div className="w-14 h-14 rounded-2xl bg-primary-foreground/10 flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-accent" />
                </div>
                <div className="text-4xl md:text-5xl font-extrabold text-primary-foreground mb-2">
                  {toFa(current ?? 0)}
                  <span className="text-2xl md:text-3xl align-baseline">{stat.suffix}</span>
                </div>
                <div className="text-sm text-primary-foreground/70">{stat.label}</div>
              </div>
            )
          })}
        </div>

        {/* Principles — a real ordered process, so numbering is meaningful */}
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          {principles.map((principle, index) => (
            <div
              key={principle.number}
              className={`reveal opacity-0 ${
                index === 1 ? "animation-delay-200" : index === 2 ? "animation-delay-400" : ""
              }`}
            >
              <div className="border-t border-primary-foreground/20 pt-8">
                <span className="text-sm font-bold text-accent mb-4 block">{principle.number}</span>
                <h3 className="text-xl md:text-2xl font-bold text-primary-foreground mb-4">{principle.title}</h3>
                <p className="text-primary-foreground/75 leading-loose">{principle.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
