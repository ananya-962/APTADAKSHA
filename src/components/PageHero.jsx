import { Link } from "react-router-dom"

export default function PageHero({ kicker, title, lede, action }) {
  return (
    <section className="border-b border-line">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <p className="text-xs uppercase tracking-[0.2em] text-gold">{kicker}</p>
        <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight text-cream md:text-5xl">{title}</h1>
        {lede && <p className="mt-5 max-w-2xl text-base leading-7 text-mist">{lede}</p>}
        {action && (
          <Link to={action.href} className="mt-8 inline-block bg-gold px-5 py-3 text-sm font-semibold text-ink">
            {action.label}
          </Link>
        )}
      </div>
    </section>
  )
}

export function CtaBand() {
  return (
    <section className="border-t border-line bg-panel">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-12 md:flex-row md:items-center">
        <div>
          <h2 className="font-serif text-3xl">Discuss a requirement</h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-mist">
            Send a short brief. If the matter is outside this practice, you will hear that directly.
          </p>
        </div>
        <Link to="/contact" className="bg-gold px-5 py-3 text-sm font-semibold text-ink">
          Open the contact form
        </Link>
      </div>
    </section>
  )
}
