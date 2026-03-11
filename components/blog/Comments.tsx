"use client"
import { useEffect, useRef } from "react"
import { useTheme } from "next-themes"

export function Comments() {
  const { resolvedTheme } = useTheme()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return
    // 기존 스크립트 제거
    ref.current.innerHTML = ""

    const script = document.createElement("script")
    script.src = "https://giscus.app/client.js"
    script.setAttribute("data-repo", "xl8-ai/blog")
    script.setAttribute("data-repo-id", "REPLACE_WITH_YOUR_REPO_ID")
    script.setAttribute("data-category", "Announcements")
    script.setAttribute("data-category-id", "REPLACE_WITH_YOUR_CATEGORY_ID")
    script.setAttribute("data-mapping", "pathname")
    script.setAttribute("data-strict", "0")
    script.setAttribute("data-reactions-enabled", "1")
    script.setAttribute("data-emit-metadata", "0")
    script.setAttribute("data-input-position", "bottom")
    script.setAttribute("data-theme", resolvedTheme === "dark" ? "dark" : "light")
    script.setAttribute("data-lang", "ko")
    script.setAttribute("crossorigin", "anonymous")
    script.async = true

    ref.current.appendChild(script)
  }, [resolvedTheme])

  return (
    <section className="mt-8">
      <h2 className="mb-6 text-xl font-semibold">댓글</h2>
      {/* Giscus 설정 방법:
          1. https://giscus.app 에서 저장소 연결
          2. REPLACE_WITH_YOUR_REPO_ID, REPLACE_WITH_YOUR_CATEGORY_ID를 실제 값으로 교체
          3. GitHub 저장소 → Settings → Discussions 활성화 필요 */}
      <div ref={ref} />
    </section>
  )
}
