import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { BLOG_POSTS } from "@/lib/blog-data"
import JsonLd from "@/components/json-ld"
import Title from "@/components/title"
import styles from "./blog.module.css"

const BASE = "https://albaniancoder.vercel.app"

export const metadata: Metadata = {
  title: "Blog: Guide su Siti Web, E-commerce e SEO per PMI",
  description:
    "Guide pratiche su siti web, e-commerce, gestionali su misura e SEO locale, scritte per PMI e professionisti. Costi reali, tempi e cosa funziona davvero.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Blog: Guide su Siti Web, E-commerce e SEO per PMI",
    description:
      "Guide pratiche su siti web, e-commerce, gestionali su misura e SEO locale, scritte per PMI e professionisti.",
    url: "/blog",
    type: "website",
  },
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" })
}

export default function BlogIndexPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${BASE}/blog` },
    ],
  }

  return (
    <div className="wrap" lang="it">
      <JsonLd data={breadcrumb} />

      <div className={styles.intro}>
        <p className="eyebrow">Guide e approfondimenti</p>
        <Title as="h1" text="Quello che di solito spiego al telefono," dim="scritto una volta sola." />
        <p className="lead">
          Guide su siti web, e-commerce, gestionali e posizionamento, pensate per chi deve decidere e non fa questo di
          mestiere. Niente gergo, prezzi indicati dove servono.
        </p>
      </div>

      <ul className={styles.posts}>
        {BLOG_POSTS.map((post, i) => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}`}>
              <span className={styles.photo}>
                <Image src={`/guides/${post.slug}.webp`} alt="" fill sizes="(max-width: 820px) 100vw, 50vw" priority={i < 2} />
              </span>
              <span className={styles.meta}>
                <span>{post.category}</span>
                <span>{post.readTime}</span>
              </span>
              <h2 className="h3">{post.title}</h2>
              <p>{post.excerpt}</p>
              <span className={styles.foot}>
                <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                <span>
                  Leggi <ArrowRight size={16} aria-hidden="true" />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
