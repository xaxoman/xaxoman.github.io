import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, Check } from "lucide-react"
import { BLOG_POSTS, getPostBySlug } from "@/lib/blog-data"
import JsonLd from "@/components/json-ld"
import CtaBand from "@/components/cta-band"
import styles from "./post.module.css"

const BASE = "https://albaniancoder.vercel.app"

type PageProps = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return { title: "Articolo non trovato" }

  return {
    title: `${post.title} | Dennis Xhafaj`,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `/blog/${post.slug}`,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: ["Dennis Xhafaj"],
    },
  }
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" })
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()

  const url = `${BASE}/blog/${post.slug}`
  const related = post.related.map(getPostBySlug).filter(Boolean)

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: post.title,
        description: post.description,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        inLanguage: "it-IT",
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        author: {
          "@type": "Person",
          name: "Dennis Xhafaj",
          url: `${BASE}/about`,
          sameAs: ["https://github.com/xaxoman", "https://linkedin.com/in/dennis-xhafaj-b48a2528a"],
        },
        publisher: { "@type": "Person", name: "Dennis Xhafaj", url: BASE },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: post.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BASE },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${BASE}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
    ],
  }

  return (
    <article className={`wrap ${styles.article}`} lang="it">
      <JsonLd data={jsonLd} />

      <header className={styles.header}>
        <Link href="/blog" className={styles.back}>
          <ArrowLeft size={17} aria-hidden="true" /> Tutte le guide
        </Link>
        <p className="eyebrow">
          {post.category} · {post.readTime} di lettura
        </p>
        <h1>{post.title}</h1>
        <p className="lead">{post.excerpt}</p>
        <p className={styles.dates}>
          Pubblicato il <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          {post.updatedAt !== post.publishedAt && (
            <>
              {" · "}Aggiornato il <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time>
            </>
          )}
        </p>
      </header>

      <div className={styles.photo}>
        <Image src={`/guides/${post.slug}.webp`} alt="" fill sizes="(max-width: 1376px) 100vw, 1344px" priority />
      </div>

      <div className={styles.body}>
        <p className={styles.opening}>{post.intro}</p>

        <section>
          <h2>{post.problem.title}</h2>
          <p>{post.problem.intro}</p>
          <ul className={styles.points}>
            {post.problem.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2>{post.solution.title}</h2>
          <p>{post.solution.intro}</p>
          {post.solution.steps.map((step) => (
            <div key={step.title} className={styles.step}>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              {step.bullets && (
                <ul className={styles.ticks}>
                  {step.bullets.map((b) => (
                    <li key={b}>
                      <Check className="tick" aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          <p>
            Se vuoi vedere come imposto questi progetti,{" "}
            <Link href={post.service.href} className="underlined">
              {post.service.label}
            </Link>
            .
          </p>
        </section>

        {post.costs && (
          <section>
            <h2>{post.costs.title}</h2>
            <p>{post.costs.intro}</p>
            <dl className={styles.costs}>
              {post.costs.rows.map((row) => (
                <div key={row.label}>
                  <dt>
                    {row.label}
                    <small>{row.note}</small>
                  </dt>
                  <dd>{row.range}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        <section>
          <h2>Domande frequenti</h2>
          {post.faqs.map((faq) => (
            <div key={faq.question} className={styles.step}>
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </div>
          ))}
        </section>

        <div className={styles.author}>
          <Image src="/profile-image.png" alt="" width={72} height={72} />
          <div>
            <strong>Dennis Xhafaj</strong>
            <p>
              Sviluppatore full-stack freelance a Crema. Costruisco siti, e-commerce, app e automazioni per PMI e
              professionisti del territorio.
            </p>
            <Link href="/about" className="underlined">
              Chi sono
            </Link>
          </div>
        </div>

        {related.length > 0 && (
          <section>
            <h2>Articoli correlati</h2>
            <ul className={styles.related}>
              {related.map((r) => (
                <li key={r!.slug}>
                  <Link href={`/blog/${r!.slug}`}>
                    {r!.title}
                    <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <CtaBand text="Hai un progetto simile? Descrivilo in un breve brief." label="Invia un brief" />
    </article>
  )
}
