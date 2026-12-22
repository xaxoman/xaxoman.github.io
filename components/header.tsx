"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { t } from "@/contexts/language-context"
import LanguageSwitcher from "./language-switcher"
import ThemeToggle from "./theme-toggle"
import styles from "./header.module.css"

const NAV = [
  { key: "nav.work", href: "/work" },
  { key: "nav.services", href: "/services" },
  { key: "nav.ai", href: "/#ai", isNew: true },
  { key: "nav.prices", href: "/#prezzi" },
  { key: "nav.guides", href: "/blog" },
  { key: "nav.about", href: "/about" },
]

export default function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  // The home page ends with the brief itself; everywhere else it is a page away.
  const briefHref = pathname === "/" ? "/#brief" : "/contact"

  return (
    <header className={styles.header}>
      <div className={`wrap ${styles.bar}`}>
        <Link href="/" className={styles.logo} onClick={close}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/favicon.svg" alt="" width={34} height={34} />
          Dennis Xhafaj
        </Link>

        <nav id="menu" className={styles.nav} data-open={open}>
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={close}
              aria-current={pathname === item.href || (item.href === "/blog" && pathname.startsWith("/blog/")) ? "page" : undefined}
            >
              {t(item.key)}
              {item.isNew && <span className={styles.new}>{t("nav.new")}</span>}
            </Link>
          ))}
          <Link href={briefHref} onClick={close} className={`btn btn-gloss ${styles.menuCta}`}>
            {t("nav.cta")}
          </Link>
        </nav>

        <div className={styles.tools}>
          <LanguageSwitcher className={styles.tool} />
          <ThemeToggle className={styles.tool} />
          <button
            type="button"
            className={`${styles.tool} ${styles.burger}`}
            aria-label={t("nav.menu")}
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={21} strokeWidth={1.7} /> : <Menu size={21} strokeWidth={1.7} />}
          </button>
          <Link href={briefHref} className={`btn btn-sm ${styles.cta}`}>
            {t("nav.cta")}
          </Link>
        </div>
      </div>
    </header>
  )
}
