import type React from "react"
import Image from "next/image"
import { t } from "@/contexts/language-context"
import styles from "./about-intro.module.css"

/** Portrait beside a text column, closed by the practical facts. Used on the
 *  home page and at the top of the about page. */
export default function AboutIntro({ children, status = false }: { children: React.ReactNode; status?: boolean }) {
  const facts = ["basedIn", "works", "languages", ...(status ? ["status"] : [])]
  return (
    <div className={styles.about} data-long={status}>
      <div className={`grow ${styles.portrait}`}>
        <Image src="/profile-image.png" alt="Dennis Xhafaj" fill sizes="(max-width: 820px) 100vw, 44vw" />
      </div>
      <div className={styles.text}>
        {children}
        <dl>
          {facts.map((k) => (
            <div key={k}>
              <dt>{t(`about.info.${k}.label`)}</dt>
              <dd>{t(`about.info.${k}.value`)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}
