"use client"

import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ScanFace, Fingerprint, DoorOpen } from "lucide-react"
import { ScrollBlurText } from "@/components/scroll-blur-text"

const products = [
  {
    name: "چهره‌نگار",
    description:
      "تشخیص چهره مبتنی بر هوش مصنوعی برای احراز هویت بدون تماس در ورودی سازمان‌ها، با تشخیص زنده‌بودن و مقاومت در برابر جعل.",
    icon: ScanFace,
    tag: "تشخیص چهره",
    gradient: "from-primary to-secondary",
  },
  {
    name: "اثرانگشت هوشمند",
    description:
      "ثبت و تطبیق سریع اثر انگشت با حسگرهای دقیق، مناسب حضور و غیاب کارکنان و کنترل دسترسی به فضاهای حساس.",
    icon: Fingerprint,
    tag: "اثر انگشت",
    gradient: "from-secondary to-accent",
  },
  {
    name: "کنترل تردد",
    description:
      "مدیریت یکپارچه ورود و خروج، گیت‌ها و درب‌های هوشمند با گزارش‌گیری لحظه‌ای و تعریف سطوح دسترسی چندگانه.",
    icon: DoorOpen,
    tag: "کنترل دسترسی",
    gradient: "from-primary to-accent",
  },
]

export function ProductSection() {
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
    <section ref={sectionRef} id="produits" className="py-24 lg:py-32 bg-muted/40">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 lg:mb-20">
          <p className="reveal opacity-0 text-sm font-semibold text-accent mb-4">راهکارهای ما</p>
          <ScrollBlurText
            text="سامانه‌هایی که برای امنیت شما ساخته شده‌اند"
            className="text-3xl md:text-5xl font-extrabold text-foreground text-balance mb-6 leading-snug"
          />
          <p className="reveal opacity-0 animation-delay-400 text-lg text-muted-foreground max-w-2xl mx-auto leading-loose">
            هر محصول حاصل سال‌ها پژوهش در حوزه بینایی ماشین و امنیت است؛ طراحی‌شده برای استقرار آسان در سازمان‌های ایرانی.
          </p>
        </div>

        <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide lg:grid lg:grid-cols-3 lg:gap-8 lg:overflow-visible -mx-6 px-6 lg:mx-0">
          {products.map((product, index) => {
            const Icon = product.icon
            return (
              <div
                key={product.name}
                className={`reveal opacity-0 ${
                  index === 1 ? "animation-delay-200" : index === 2 ? "animation-delay-400" : ""
                } group min-w-[82vw] md:min-w-[60vw] lg:min-w-0 snap-center`}
              >
                <div className="h-full bg-card rounded-3xl overflow-hidden border border-border shadow-lg shadow-primary/5 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 transition-all duration-500">
                  {/* Visual header (replaces stock photo) */}
                  <div className={`relative aspect-[5/3] overflow-hidden bg-gradient-to-bl ${product.gradient}`}>
                    <div className="absolute inset-0 bg-[linear-gradient(oklch(1_0_0/0.08)_1px,transparent_1px),linear-gradient(90deg,oklch(1_0_0/0.08)_1px,transparent_1px)] bg-[size:30px_30px]" />
                    <Icon className="absolute inset-0 m-auto h-20 w-20 text-background/95" strokeWidth={1.4} />
                    <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-background/30 to-transparent blur-sm animate-scan" />
                    <span className="absolute top-4 start-4 bg-background/95 backdrop-blur-sm text-foreground text-xs font-semibold px-3 py-1.5 rounded-full">
                      {product.tag}
                    </span>
                  </div>
                  <div className="p-6 lg:p-8">
                    <h3 className="text-2xl font-extrabold text-foreground mb-3">{product.name}</h3>
                    <p className="text-muted-foreground leading-loose mb-6">{product.description}</p>
                    <Button variant="ghost" className="text-primary hover:text-primary hover:bg-primary/10 p-0 h-auto font-semibold group/btn">
                      اطلاعات بیشتر
                      <ArrowLeft className="me-2 w-4 h-4 group-hover/btn:-translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
