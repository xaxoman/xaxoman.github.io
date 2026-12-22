"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { AppWindow, CornerDownRight, ShoppingBag, TabletSmartphone } from "lucide-react"
import { t } from "@/contexts/language-context"
import { useReducedMotion } from "@/hooks/use-media-query"
import { SERVICES } from "@/lib/services"
import Spark from "@/components/spark"
import styles from "./hero.module.css"

const ICONS = [
  { color: "var(--blue)", icon: <AppWindow size={23} strokeWidth={1.8} /> },
  { color: "var(--orange)", icon: <ShoppingBag size={23} strokeWidth={1.8} /> },
  { color: "var(--green)", icon: <TabletSmartphone size={23} strokeWidth={1.8} /> },
  { color: "#ffffff", icon: <Spark className={styles.star} /> },
]

export default function Hero({ onPickService }: { onPickService: (index: number) => void }) {
  const [word, setWord] = useState(0)
  const cards = useRef<HTMLUListElement>(null)
  const still = useReducedMotion()

  // The rotating line and the matching service card move together. Reading a
  // card holds them still.
  useEffect(() => {
    if (still) return
    const timer = setInterval(() => {
      if (!cards.current?.matches(":hover, :focus-within")) setWord((w) => (w + 1) % SERVICES.length)
    }, 3600)
    return () => clearInterval(timer)
  }, [still])

  const drift = (e: React.PointerEvent<HTMLDivElement>) => {
    if (still || e.pointerType !== "mouse" || !cards.current) return
    const box = e.currentTarget.getBoundingClientRect()
    cards.current.style.setProperty("--mx", String((e.clientX - box.left) / box.width - 0.5))
    cards.current.style.setProperty("--my", String((e.clientY - box.top) / box.height - 0.5))
  }

  return (
    <section className={`wrap ${styles.section}`}>
      <div className={`panel ${styles.hero}`} onPointerMove={drift}>
        <div className={styles.core}>
          <p className={styles.author}>
            <Image src="/profile-image.png" alt="" width={36} height={36} priority />
            <span>
              <strong>{t("hero.author")}</strong>
              {t("hero.role")}
            </span>
          </p>

          <h1 className={styles.title}>
            {t("hero.title")}
            <span className={styles.words}>
              {SERVICES.map((s, i) => (
                <span key={s.id} data-on={i === word} aria-hidden={i !== word}>
                  {` ${t(`hero.word.${i}`)}`}
                </span>
              ))}
            </span>
          </h1>

          <p className={`lead ${styles.promise}`}>{t("hero.promise")}</p>
          <div className={styles.actions}>
            <a href="#brief" className="btn btn-gloss">
              {t("hero.cta")}
            </a>
            <Link href="/work" className="btn btn-light">
              <CornerDownRight size={18} strokeWidth={1.8} aria-hidden="true" />
              {t("hero.work")}
            </Link>
          </div>
        </div>

        <ul ref={cards} className={styles.cards}>
          {SERVICES.map((s, i) => (
            <li key={s.id}>
              <a
                href="#servizi"
                data-on={i === word}
                onClick={(e) => {
                  e.preventDefault()
                  onPickService(i)
                }}
              >
                <span className={styles.icon} style={{ "--c": ICONS[i].color } as React.CSSProperties} data-dark={i === 3}>
                  {ICONS[i].icon}
                </span>
                <h2>{t(`service.${s.id}.title`)}</h2>
                <p>{t(`service.${s.id}.short`)}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
