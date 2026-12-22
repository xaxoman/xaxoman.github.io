"use client"

import type React from "react"
import { useEffect, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { t } from "@/contexts/language-context"
import { useReducedMotion } from "@/hooks/use-media-query"
import { GITHUB } from "@/lib/links"
import CtaBand from "@/components/cta-band"
import Title from "@/components/title"
import styles from "./work.module.css"

type Project = {
  id: string
  image: string
  /** Shown around the image: matches its own background. */
  color: string
  /** The image is a page, not a composition: show it whole, with a margin. */
  framed?: boolean
  tag: "mobileApp" | "freelance" | "openSource"
  tech: string[]
  href: string
  label: "askMe" | "visitSite" | "viewGithub"
  privacy?: string
}

const PROJECTS: Project[] = [
  {
    id: "wakeForFajr",
    image: "/about-projects/wake-for-fajr.webp",
    color: "#0b1326",
    tag: "mobileApp",
    tech: ["React Native", "Expo", "TypeScript", "Kotlin"],
    href: "/contact",
    label: "askMe",
    privacy: "/privacy/wake-for-fajr",
  },
  {
    id: "emerson",
    image: "/about-projects/project_emerson.png",
    color: "#8f0f1c",
    tag: "freelance",
    tech: ["HTML", "CSS", "JavaScript", "HUGO"],
    href: "https://www.emersontelefonia.com",
    label: "visitSite",
  },
  {
    id: "contabite",
    image: "/about-projects/contabite.webp",
    color: "#000000",
    tag: "mobileApp",
    tech: ["React Native", "Expo", "AI"],
    href: "/contact",
    label: "askMe",
  },
  {
    id: "itrack",
    image: "/about-projects/itrack-frame.png",
    color: "#1b2033",
    tag: "openSource",
    tech: ["TypeScript", "React", "Tailwind CSS"],
    href: `${GITHUB}/iTrack-open-source-workout-app`,
    label: "viewGithub",
  },
  {
    id: "pizzeriaKing",
    image: "/about-projects/pizzeria-king.png",
    color: "#f5b61f",
    framed: true,
    tag: "freelance",
    tech: ["React", "HTML", "CSS", "JavaScript"],
    href: "/contact",
    label: "askMe",
  },
  {
    id: "addictionTracker",
    image: "/about-projects/addiction_tracker.png",
    color: "#000000",
    tag: "mobileApp",
    tech: ["Next.js", "React", "Capacitor", "Tailwind CSS"],
    href: GITHUB,
    label: "viewGithub",
  },
]

export default function WorkClient() {
  return (
    <>
      <div className={`wrap ${styles.intro}`}>
        <p className="eyebrow">{t("work.eyebrow")}</p>
        <Title as="h1" text={t("work.title")} dim={t("work.titleDim")} />
        <p className="lead">{t("work.lead")}</p>
      </div>

      <ul className={`wrap ${styles.projects}`}>
        {PROJECTS.map((p, i) => (
          <li key={p.id}>
            <p className={styles.meta}>
              <span>{t(`tag.${p.tag}`)}</span>
              <span>{`0${i + 1}`}</span>
            </p>
            <h2 className="h3">{t(`project.${p.id}.title`)}</h2>
            <ProjectLink project={p} className={styles.picture} data-framed={p.framed} style={{ background: p.color }} hidden>
              <Image
                src={p.image}
                alt=""
                {...(p.framed ? { width: 1892, height: 860 } : { fill: true })}
                sizes="(max-width: 820px) 100vw, 50vw"
                priority={i < 2}
              />
              <Pointer text={t(p.label === "askMe" ? "work.cursor.ask" : "work.cursor.open")} />
            </ProjectLink>
            <p className={styles.description}>{t(`project.${p.id}.description`)}</p>
            <ul className={styles.tech}>
              {p.tech.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
            <div className={styles.links}>
              <ProjectLink project={p}>
                {t(`project.link.${p.label}`)}
                <span className="sr-only">: {t(`project.${p.id}.title`)}</span>
              </ProjectLink>
              {p.privacy && <Link href={p.privacy}>{t("project.link.privacy")}</Link>}
            </div>
          </li>
        ))}
      </ul>

      <div className={`wrap ${styles.close}`}>
        <CtaBand text={t("work.cta")} label={t("nav.cta")} />
      </div>
    </>
  )
}

/** `hidden` marks the picture: same destination as the text link below, so
 *  keyboards and screen readers meet it only once. */
function ProjectLink({
  project,
  hidden,
  children,
  ...rest
}: { project: Project; hidden?: boolean; children: React.ReactNode } & Omit<React.ComponentProps<"a">, "href" | "ref">) {
  const props = { ...rest, href: project.href, ...(hidden ? { tabIndex: -1, "aria-hidden": true } : {}) }
  return project.href.startsWith("/") ? (
    <Link {...props}>{children}</Link>
  ) : (
    <a {...props} target="_blank" rel="noopener">
      {children}
    </a>
  )
}

/** Round label that follows the mouse over a project picture. */
function Pointer({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const still = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    const picture = el?.parentElement
    if (!el || !picture || still) return

    const target = { x: 0, y: 0, scale: 0 }
    const now = { x: 0, y: 0, scale: 0 }
    let frame = 0
    const draw = () => {
      now.x += (target.x - now.x) * 0.2
      now.y += (target.y - now.y) * 0.2
      now.scale += (target.scale - now.scale) * 0.18
      el.style.transform = `translate(${now.x}px, ${now.y}px) scale(${now.scale})`
      frame = target.scale || now.scale > 0.01 ? requestAnimationFrame(draw) : 0
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      const box = picture.getBoundingClientRect()
      target.x = e.clientX - box.left
      target.y = e.clientY - box.top
      if (now.scale < 0.05) Object.assign(now, { x: target.x, y: target.y })
      target.scale = 1
      frame ||= requestAnimationFrame(draw)
    }
    const leave = () => {
      target.scale = 0
    }

    picture.addEventListener("pointermove", move)
    picture.addEventListener("pointerleave", leave)
    return () => {
      cancelAnimationFrame(frame)
      picture.removeEventListener("pointermove", move)
      picture.removeEventListener("pointerleave", leave)
    }
  }, [still])

  return (
    <span ref={ref} className={styles.pointer}>
      {text}
    </span>
  )
}
