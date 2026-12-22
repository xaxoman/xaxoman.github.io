"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"
import { t } from "@/contexts/language-context"
import { useReducedMotion } from "@/hooks/use-media-query"
import Title from "@/components/title"
import styles from "./reviews.module.css"

/** Real quotes from real clients: never edit the words or add invented ones. */
const REVIEWS = [
  { id: "edilbeti", initials: "EB", color: "#d3ab5c", href: "https://edilbeti.vercel.app" },
  { id: "emerson", initials: "ET", color: "#ef4a57", href: "https://www.emersontelefonia.com" },
  { id: "king", initials: "PK", color: "#f7bd2c" },
]
const COUNT = REVIEWS.length
const SECONDS = 5

/** One review in front, the others tilted behind it on either side. It moves on
 *  by itself while on screen, waits under the pointer or the keyboard focus, and
 *  stops for good once someone takes over. */
export default function Reviews() {
  const stage = useRef<HTMLDivElement>(null)
  const swipe = useRef<number | null>(null)
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)
  const [held, setHeld] = useState(false)
  const [visible, setVisible] = useState(false)
  const still = useReducedMotion()
  const playing = auto && visible && !held && !still

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.5 })
    if (stage.current) observer.observe(stage.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => setActive((a) => (a + 1) % COUNT), SECONDS * 1000)
    return () => clearTimeout(timer)
  }, [playing, active])

  const show = (index: number) => {
    setAuto(false)
    setActive((index + COUNT) % COUNT)
  }
  const onPointerUp = (e: React.PointerEvent) => {
    const distance = swipe.current === null ? 0 : e.clientX - swipe.current
    swipe.current = null
    if (Math.abs(distance) > 45) show(active + (distance < 0 ? 1 : -1))
  }

  return (
    <section id="recensioni" className="section">
      <div className="wrap section-head center">
        <p className="eyebrow">{t("reviews.eyebrow")}</p>
        <Title text={t("reviews.title")} dim={t("reviews.titleDim")} />
      </div>

      <div
        role="group"
        aria-roledescription={t("reviews.carousel")}
        aria-label={`${t("reviews.title")} ${t("reviews.titleDim")}`}
        onMouseEnter={() => setHeld(true)}
        onMouseLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={() => setHeld(false)}
      >
        <div
          ref={stage}
          className={styles.stage}
          aria-live={auto ? "off" : "polite"}
          onPointerDown={(e) => {
            swipe.current = e.clientX
          }}
          onPointerUp={onPointerUp}
          onPointerCancel={() => {
            swipe.current = null
          }}
        >
          {REVIEWS.map((r, i) => {
            const front = i === active
            const side = front ? "front" : (i - active + COUNT) % COUNT === 1 ? "right" : "left"
            return (
              <figure
                key={r.id}
                className={`panel ${styles.card}`}
                data-side={side}
                style={{ "--client": r.color } as React.CSSProperties}
                aria-hidden={!front}
                onClick={front ? undefined : () => show(i)}
              >
                <svg className={styles.mark} viewBox="0 0 48 36" aria-hidden="true">
                  <path d="M0 36V20C0 8 7 1 19 0v8c-6 1-9 4-9 9h9v19zM27 36V20C27 8 34 1 46 0v8c-6 1-9 4-9 9h9v19z" />
                </svg>
                <blockquote>{t(`review.${r.id}.quote`)}</blockquote>
                <figcaption>
                  <span className={styles.initials} aria-hidden="true">
                    {r.initials}
                  </span>
                  <span>
                    <strong>{t(`review.${r.id}.name`)}</strong>
                    {t(`review.${r.id}.what`)}
                  </span>
                  {r.href && (
                    <a href={r.href} target="_blank" rel="noopener" tabIndex={front ? undefined : -1} className={styles.visit}>
                      <span>{t("reviews.visit")}</span>
                      <ArrowUpRight size={18} strokeWidth={1.9} aria-hidden="true" />
                      <span className="sr-only">: {t(`review.${r.id}.name`)}</span>
                    </a>
                  )}
                </figcaption>
              </figure>
            )
          })}
        </div>

        <div className={styles.controls}>
          <button type="button" className={styles.arrow} aria-label={t("reviews.prev")} onClick={() => show(active - 1)}>
            <ArrowLeft size={21} strokeWidth={1.8} />
          </button>
          <div className={styles.dots}>
            {REVIEWS.map((r, i) => (
              <button
                key={r.id}
                type="button"
                aria-label={t(`review.${r.id}.name`)}
                aria-current={i === active}
                data-playing={playing && i === active}
                style={{ "--time": `${SECONDS}s` } as React.CSSProperties}
                onClick={() => show(i)}
              >
                <span />
              </button>
            ))}
          </div>
          <button type="button" className={styles.arrow} aria-label={t("reviews.next")} onClick={() => show(active + 1)}>
            <ArrowRight size={21} strokeWidth={1.8} />
          </button>
        </div>
      </div>
    </section>
  )
}
