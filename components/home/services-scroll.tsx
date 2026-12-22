"use client"

import type React from "react"
import { useCallback, useEffect, useImperativeHandle, useRef, useState } from "react"
import { flushSync } from "react-dom"
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { t } from "@/contexts/language-context"
import { useReducedMotion } from "@/hooks/use-media-query"
import { SERVICES } from "@/lib/services"
import Scene from "@/components/scenes"
import Title from "@/components/title"
import styles from "./services-scroll.module.css"

/** Where the section holds still while the services open in turn. Keep in sync
 *  with the media queries in the stylesheet. */
const HELD = "(min-width: 821px) and (min-height: 620px)"
const HEADER = 80
const only = (index: number) => SERVICES.map((_, i) => i === index)

export type ServicesHandle = {
  /** Scrolls to a service and opens it. */
  open: (index: number) => void
  /** Opens everything at once, so that a jump past the section lands where it
   *  should instead of being pushed down by items opening on the way. */
  settle: () => void
}

/** The four services. On large screens the section stays put and scrolling opens
 *  one after the other; on phones each opens as it is reached and stays open. */
export default function ServicesScroll({ ref }: { ref?: React.Ref<ServicesHandle> }) {
  const section = useRef<HTMLElement>(null)
  const holder = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const items = useRef<(HTMLLIElement | null)[]>([])
  const reached = useRef(1)
  const [open, setOpen] = useState(() => only(0))
  const [instant, setInstant] = useState(false)
  const still = useReducedMotion()

  useEffect(() => {
    const held = window.matchMedia(HELD)
    let current = -1
    let busy = false
    let queued = 0
    let timer: ReturnType<typeof setTimeout> | undefined

    const follow = () => {
      queued = 0
      const el = section.current
      if (!el || !holder.current) return

      if (held.matches) {
        const start = el.getBoundingClientRect().top - HEADER
        const room = el.offsetHeight - holder.current.offsetHeight
        const progress = Math.min(3.999, Math.max(0, (-start / room) * 4))
        const index = Math.floor(progress)
        items.current.forEach((li, i) => li?.style.setProperty("--progress", String(Math.min(1, Math.max(0, progress - i)))))
        if (index !== current) setOpen(only((current = index)))
        return
      }

      // One at a time: wait for an item to finish opening before testing the next
      const next = items.current[reached.current]
      if (busy || !next || next.getBoundingClientRect().top > window.innerHeight * 0.72) return
      const index = reached.current++
      setOpen((o) => o.map((v, i) => v || i === index))
      busy = true
      timer = setTimeout(() => {
        busy = false
        follow()
      }, 480)
    }

    const fit = () => {
      const height = stage.current?.offsetHeight
      if (height) stage.current?.style.setProperty("--fit", Math.min(1, height / 600).toFixed(3))
      follow()
    }
    const onScroll = () => {
      queued ||= requestAnimationFrame(follow)
    }
    const onChange = () => {
      current = -1
      if (!held.matches) setOpen(SERVICES.map((_, i) => i < reached.current))
      fit()
    }

    fit()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", fit)
    held.addEventListener("change", onChange)
    return () => {
      cancelAnimationFrame(queued)
      clearTimeout(timer)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", fit)
      held.removeEventListener("change", onChange)
    }
  }, [])

  const settle = useCallback(() => {
    if (window.matchMedia(HELD).matches || reached.current >= SERVICES.length) return
    reached.current = SERVICES.length
    flushSync(() => {
      setInstant(true)
      setOpen(SERVICES.map(() => true))
    })
    setTimeout(() => setInstant(false), 80)
  }, [])

  const goTo = useCallback(
    (index: number) => {
      const behavior = still ? "auto" : "smooth"
      if (window.matchMedia(HELD).matches) {
        const el = section.current!
        const room = el.offsetHeight - holder.current!.offsetHeight
        const start = el.getBoundingClientRect().top + window.scrollY - HEADER
        window.scrollTo({ top: start + (room * (index + 0.12)) / 4, behavior })
      } else {
        settle()
        setOpen((o) => o.map((v, i) => v || i === index))
        items.current[index]?.scrollIntoView({ behavior })
      }
    },
    [settle, still],
  )

  useImperativeHandle(ref, () => ({ open: goTo, settle }), [goTo, settle])

  // Any jump to another part of the page goes through settle() first, and so
  // does arriving from another page with a #section in the address.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element).closest?.('a[href*="#"]')) settle()
    }
    document.addEventListener("click", onClick, true)

    const { hash } = window.location
    const frame = hash
      ? requestAnimationFrame(() => {
          settle()
          document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "instant" })
        })
      : 0
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener("click", onClick, true)
    }
  }, [settle])

  const press = (index: number) => {
    if (window.matchMedia(HELD).matches) goTo(index)
    else setOpen((o) => o.map((v, i) => (i === index ? !v : v)))
  }

  return (
    <section ref={section} id="servizi" className={styles.section}>
      <div ref={holder} className={`wrap ${styles.holder}`}>
        <div className={styles.head}>
          <p className="eyebrow">{t("build.eyebrow")}</p>
          <Title className="h2" text={t("build.title")} dim={t("build.titleDim")} />
        </div>

        <div className={styles.columns}>
          <ul className={styles.list} data-instant={instant}>
            {SERVICES.map((s, i) => (
              <li
                key={s.id}
                ref={(el) => {
                  items.current[i] = el
                }}
                data-open={open[i]}
              >
                <h3>
                  <button type="button" aria-expanded={open[i]} aria-controls={`service-${s.id}`} onClick={() => press(i)}>
                    <span className={styles.number}>{`0${i + 1}`}</span>
                    {t(`service.${s.id}.title`)}
                    {s.id === "automation" ? (
                      <span className={styles.new}>{t("nav.new")}</span>
                    ) : (
                      <span className={styles.from}>{t(`service.${s.id}.from`)}</span>
                    )}
                  </button>
                </h3>
                <div id={`service-${s.id}`} className={styles.more}>
                  <div>
                    <p>{t(`service.${s.id}.description`)}</p>
                    <ul>
                      {[0, 1, 2].map((n) => (
                        <li key={n}>
                          <Check className="tick" aria-hidden="true" />
                          {t(`service.${s.id}.bullet.${n}`)}
                        </li>
                      ))}
                    </ul>
                    <Link href={`/services#${s.anchor}`} className={styles.details}>
                      {t("build.details")}
                      <ArrowRight size={16} aria-hidden="true" />
                      <span className="sr-only">: {t(`service.${s.id}.title`)}</span>
                    </Link>
                    <Scene index={i} className={styles.inlineScene} />
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div ref={stage} className={styles.stage}>
            {SERVICES.map((s, i) => (
              <div key={s.id} data-on={open[i]}>
                <Scene index={i} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
