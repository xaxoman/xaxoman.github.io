"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowRight } from "lucide-react"
import { t } from "@/contexts/language-context"
import { SERVICES } from "@/lib/services"
import { EMAIL, GITHUB, LINKEDIN } from "@/lib/links"
import styles from "./footer.module.css"

const external = { target: "_blank", rel: "noopener" }

export default function Footer() {
  const briefHref = usePathname() === "/" ? "/#brief" : "/contact"

  return (
    <footer className={`wrap panel ${styles.footer}`}>
      <div className={styles.questions}>
        <h2 className="h2">{t("footer.title")}</h2>
        <ul>
          <li>
            <small>{t("footer.read")}</small>
            <Link href="/blog">{t("footer.read.link")}</Link>
          </li>
          <li>
            <small>{t("footer.write")}</small>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </li>
          <li>
            <small>{t("footer.start")}</small>
            <Link href={briefHref}>{t("nav.cta")}</Link>
          </li>
        </ul>
      </div>

      <Link href="/" className={styles.logo}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/favicon.svg" alt="" width={34} height={34} />
        Dennis Xhafaj
      </Link>

      <div className={styles.columns}>
        <div>
          <h3>
            <Link href="/services">
              {t("nav.services")} <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </h3>
          {SERVICES.map((s) => (
            <Link key={s.id} href={`/services#${s.anchor}`}>
              {t(`service.${s.id}.title`)}
            </Link>
          ))}
        </div>
        <div>
          <h3>
            <Link href="/work">
              {t("nav.work")} <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </h3>
          <Link href="/work">{t("footer.allWork")}</Link>
          <a href="https://www.emersontelefonia.com" {...external}>
            {t("project.emerson.title")}
          </a>
          <a href={`${GITHUB}/iTrack-open-source-workout-app`} {...external}>
            {t("project.itrack.title")}
          </a>
          <a href={GITHUB} {...external}>
            {t("project.addictionTracker.title")}
          </a>
        </div>
        <div>
          <h3>
            <Link href="/blog">
              {t("nav.guides")} <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </h3>
          <Link href="/blog/quanto-costa-un-sito-web">{t("footer.guide.price")}</Link>
          <Link href="/blog/freelance-o-agenzia-web">{t("footer.guide.freelance")}</Link>
          <Link href="/blog/seo-locale-google-maps-crema">{t("footer.guide.seo")}</Link>
          <Link href="/blog/portale-ordini-b2b">{t("footer.guide.b2b")}</Link>
        </div>
        <div>
          <h3>
            <Link href="/contact">
              {t("footer.contact")} <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </h3>
          <Link href="/contact">{t("nav.cta")}</Link>
          <a href={GITHUB} {...external}>
            GitHub
          </a>
          <a href={LINKEDIN} {...external}>
            LinkedIn
          </a>
          <Link href="/about">{t("nav.about")}</Link>
        </div>
      </div>

      <div className={styles.base}>
        <span suppressHydrationWarning>{t("footer.copyright").replace("{year}", String(new Date().getFullYear()))}</span>
        <button type="button" onClick={() => window.scrollTo({ top: 0 })}>
          {t("footer.top")}
        </button>
      </div>
    </footer>
  )
}
