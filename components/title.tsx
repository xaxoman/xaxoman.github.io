import type React from "react"

/** Keeps hyphenated words such as "full-stack" on one line. */
function keepHyphens(text: string): React.ReactNode {
  return text.split(/(\S+-\S+)/).map((part, i) =>
    i % 2 ? (
      <span key={i} className="nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  )
}

/** Two-tone heading: the first half in ink, the second in grey. */
export default function Title({
  as: Tag = "h2",
  text,
  dim,
  className,
}: {
  as?: "h1" | "h2" | "h3"
  text: string
  dim?: string
  className?: string
}) {
  return (
    <Tag className={className ?? (Tag === "h1" ? "h1" : "h2 rise")}>
      {keepHyphens(text)}
      {dim && <span className="quiet"> {keepHyphens(dim)}</span>}
    </Tag>
  )
}
