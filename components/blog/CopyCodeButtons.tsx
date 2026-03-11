"use client"
import { useEffect } from "react"

export function CopyCodeButtons() {
  useEffect(() => {
    const blocks = document.querySelectorAll<HTMLElement>(".prose pre")
    blocks.forEach(pre => {
      if (pre.querySelector(".copy-btn")) return
      pre.style.position = "relative"

      const btn = document.createElement("button")
      btn.className =
        "copy-btn absolute top-2 right-2 rounded px-2 py-1 text-xs bg-muted/80 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
      btn.textContent = "복사"

      btn.addEventListener("click", async () => {
        const code = pre.querySelector("code")?.textContent ?? ""
        await navigator.clipboard.writeText(code)
        btn.textContent = "\u2713 복사됨"
        setTimeout(() => { btn.textContent = "복사" }, 2000)
      })

      pre.appendChild(btn)
    })
  }, [])

  return null
}
