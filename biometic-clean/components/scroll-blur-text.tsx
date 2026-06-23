"use client"

import { useEffect, useRef, useState } from "react"

interface ScrollBlurTextProps {
  text: string
  className?: string
  startBlur?: number
  endBlur?: number
  as?: "h1" | "h2" | "h3"
}

/**
 * Word-by-word scroll reveal with a de-blur effect.
 * Splitting by word is RTL/Persian-safe (keeps letter joining intact).
 */
export function ScrollBlurText({
  text,
  className = "",
  startBlur = 60,
  endBlur = 0,
  as: Tag = "h2",
}: ScrollBlurTextProps) {
  const containerRef = useRef<HTMLHeadingElement>(null)
  const [wordProgress, setWordProgress] = useState<number[]>([])

  const words = text.split(" ")

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const windowHeight = window.innerHeight
      const scrollProgress = Math.max(0, Math.min(1, (windowHeight - rect.top) / (windowHeight * 0.6)))

      const newProgress = words.map((_, index) => {
        const wordDelay = index * 0.18
        return Math.max(0, Math.min(1, (scrollProgress - wordDelay) / 0.3))
      })
      setWordProgress(newProgress)
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [words.length])

  return (
    <Tag ref={containerRef} className={className}>
      {words.map((word, index) => {
        const progress = wordProgress[index] || 0
        const blur = startBlur - (startBlur - endBlur) * progress
        return (
          <span
            key={index}
            style={{
              filter: `blur(${blur}px)`,
              opacity: progress,
              display: "inline-block",
              transition: "filter 0.3s ease-out, opacity 0.3s ease-out",
            }}
          >
            {word}
            {index < words.length - 1 ? "\u00A0" : ""}
          </span>
        )
      })}
    </Tag>
  )
}
