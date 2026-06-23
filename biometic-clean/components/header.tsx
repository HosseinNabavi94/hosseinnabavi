"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Menu, X, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"

const navItems = [
  { label: "محصولات", href: "#produits" },
  { label: "فناوری", href: "#science" },
  { label: "مشتریان", href: "#temoignages" },
  { label: "درباره ما", href: "#mission" },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className="fixed top-0 inset-x-0 z-50 p-4 lg:p-6">
      <nav
        className={`max-w-7xl mx-auto rounded-2xl border transition-all duration-300 ${
          scrolled
            ? "bg-background/85 backdrop-blur-xl border-border shadow-lg shadow-primary/5"
            : "bg-background/60 backdrop-blur-md border-border/40"
        }`}
      >
        <div className="flex items-center justify-between h-16 lg:h-18 px-5 lg:px-7">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <span className="text-xl font-extrabold tracking-tight text-foreground">بیومتیک</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-9">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:block">
            <Button className="rounded-full px-6 font-semibold">درخواست دمو</Button>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 -me-2 text-foreground"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="باز و بسته کردن منو"
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile nav */}
        {isOpen && (
          <div className="md:hidden py-5 px-5 border-t border-border/60">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-lg px-3 py-3 text-base font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Button className="rounded-full w-full mt-3 font-semibold" onClick={() => setIsOpen(false)}>
                درخواست دمو
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
