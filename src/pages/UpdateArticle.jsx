import { Link, useParams } from "react-router-dom"
import { posts } from "../content/posts"
import NotFound from "./NotFound"

export default function UpdateArticle() {
  const { slug } = useParams()
  const post = posts.find((item) => item.slug === slug)
  if (!post) return <NotFound />

  return (
    <article className="mx-auto max-w-3xl px-5 py-16">
      <Link to="/updates" className="text-sm text-gold">All insights</Link>
      <p className="mt-6 text-xs uppercase tracking-[0.16em] text-gold">{post.category} · {post.date}</p>
      <h1 className="mt-3 font-serif text-4xl leading-tight">{post.title}</h1>
      <div className="mt-8 space-y-4 text-sm leading-7 text-mist">
        {post.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </article>
  )
}
