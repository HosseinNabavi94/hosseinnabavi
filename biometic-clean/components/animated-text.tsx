"use client"

import { motion } from "framer-motion"

interface AnimatedTextProps {
  text: string
  delay?: number
  className?: string
}

/**
 * Animates text word-by-word.
 * NOTE: Persian script is cursive — letters join. We must NOT split by
 * character (that breaks the joining forms). We split by word instead.
 */
export function AnimatedText({ text, delay = 0, className = "" }: AnimatedTextProps) {
  const words = text.split(" ")

  return (
    <span className={className}>
      {words.map((word, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.55,
            delay: delay + index * 0.08,
            ease: [0.21, 0.47, 0.32, 0.98],
          }}
          style={{ display: "inline-block" }}
        >
          {word}
          {index < words.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </span>
  )
}
