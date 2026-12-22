import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { t } from "@/contexts/language-context"
import { getPostBySlug } from "@/lib/blog-data"
import Title from "@/components/title"
import styles from "./guides.module.css"

const PICKS = [
  "sito-web-aziende-manifatturiere",
  "sito-web-studio-legale-commercialista",
  "aprire-ecommerce-negozio-fisico",
  "quanto-costa-un-sito-web",
]

export default function Guides() {
  return (
    <section id="guide" className="wrap section">
      <div className={`section-head ${styles.head}`}>
        <div>
          <p className="eyebrow">{t("guides.eyebrow")}</p>
          <Title text={t("guides.title")} dim={t("guides.titleDim")} />
        </div>
        <Link href="/blog" className="btn">
          {t("guides.all")}
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
      <ul className={styles.list} lang="it">
        {PICKS.map(getPostBySlug).map(
          (post) =>
            post && (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`}>
                  <span className={styles.photo}>
                    <Image src={`/guides/${post.slug}.webp`} alt="" fill sizes="168px" />
                  </span>
                  <span>{post.category}</span>
                  <h3>{post.title}</h3>
                  <span>{post.readTime}</span>
                </Link>
              </li>
            ),
        )}
      </ul>
    </section>
  )
}
