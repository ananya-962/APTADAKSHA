import { Link } from "react-router-dom"

export default function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-24">
      <p className="text-xs uppercase tracking-[0.18em] text-gold">404</p>
      <h1 className="mt-3 font-serif text-4xl">This page is not on the site.</h1>
      <Link to="/" className="mt-6 inline-block text-gold">Back to the home page</Link>
    </section>
  )
}
