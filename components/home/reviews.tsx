import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { t } from "@/contexts/language-context"
import Title from "@/components/title"
import styles from "./reviews.module.css"

/** Real quotes from real clients: never edit the words or add invented ones. */
const REVIEWS = [
  { id: "edilbeti", image: "/clients/edilbeti.webp", color: "#c9a357", href: "https://edilbeti.vercel.app" },
  { id: "emerson", image: "/clients/emerson-telefonia.webp", color: "#8f0f1c", href: "https://www.emersontelefonia.com" },
  { id: "king", image: "/clients/pizzeria-king.webp", color: "#f5b61f" },
]

export default function Reviews() {
  return (
    <section id="recensioni" className="wrap section">
      <div className="section-head center">
        <p className="eyebrow">{t("reviews.eyebrow")}</p>
        <Title text={t("reviews.title")} dim={t("reviews.titleDim")} />
      </div>
      <ul className={styles.reviews}>
        {REVIEWS.map((r) => (
          <li key={r.id}>
            <figure>
              <div className={styles.picture} style={{ backgroundColor: r.color }}>
                <Image src={r.image} alt="" width={1000} height={625} sizes="(max-width: 820px) 90vw, 30vw" />
              </div>
              <blockquote>
                <p>{t(`review.${r.id}.quote`)}</p>
              </blockquote>
              <figcaption>
                <span>
                  <strong>{t(`review.${r.id}.name`)}</strong>
                  {t(`review.${r.id}.what`)}
                </span>
                {r.href && (
                  <a href={r.href} target="_blank" rel="noopener" aria-label={`${t("reviews.visit")}: ${t(`review.${r.id}.name`)}`}>
                    <ArrowUpRight size={20} strokeWidth={1.8} aria-hidden="true" />
                  </a>
                )}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}
