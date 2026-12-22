"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import { ArrowLeft, ArrowRight, CodeXml, FileText, KeyRound, MessageSquareText } from "lucide-react"
import { t } from "@/contexts/language-context"
import Title from "@/components/title"
import styles from "./steps.module.css"

const ICONS = [MessageSquareText, FileText, CodeXml, KeyRound]

export default function Steps() {
  const track = useRef<HTMLOListElement>(null)
  const [edge, setEdge] = useState({ start: true, end: false })

  useEffect(() => {
    const el = track.current
    if (!el) return
    const update = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft > el.scrollWidth - el.clientWidth - 8 })
    update()
    el.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      el.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [])

  const slide = (direction: 1 | -1) => {
    const el = track.current
    const card = el?.firstElementChild as HTMLElement | null
    if (el && card) el.scrollBy({ left: direction * (card.offsetWidth + 18) })
  }
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return
    e.preventDefault()
    slide(e.key === "ArrowLeft" ? -1 : 1)
  }

  return (
    <section id="metodo" className="wrap section">
      <div className={`panel grow ${styles.panel}`}>
        <div className={styles.head}>
          <Title className="h2" text={t("steps.title")} dim={t("steps.titleDim")} />
          <div>
            <p>{t("steps.lead")}</p>
            <div className={styles.controls}>
              <a href="#brief" className="btn btn-sm btn-light">
                {t("nav.cta")}
              </a>
              <span>
                <button type="button" aria-label={t("steps.prev")} disabled={edge.start} onClick={() => slide(-1)}>
                  <ArrowLeft size={21} strokeWidth={1.8} />
                </button>
                <button type="button" aria-label={t("steps.next")} disabled={edge.end} onClick={() => slide(1)}>
                  <ArrowRight size={21} strokeWidth={1.8} />
                </button>
              </span>
            </div>
          </div>
        </div>
        <ol ref={track} className={styles.track} tabIndex={0} aria-label={t("steps.title")} onKeyDown={onKeyDown}>
          {ICONS.map((Icon, i) => (
            <li key={i}>
              <Icon size={34} strokeWidth={1.3} aria-hidden="true" />
              <h3>
                {t(`step.${i}.title`)}
                <span>{i + 1}/4</span>
              </h3>
              <p>{t(`step.${i}.description`)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
