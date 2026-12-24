import { useParams } from "react-router-dom"
import PageHero, { CtaBand } from "../components/PageHero"
import { services } from "../content/site"
import NotFound from "./NotFound"

export default function ServicePage() {
  const { slug } = useParams()
  const service = services.find((item) => item.slug === slug)
  if (!service) return <NotFound />

  return (
    <>
      <PageHero kicker={service.kicker} title={service.title} lede={service.summary} />
      <section className="mx-auto grid max-w-6xl gap-4 px-5 py-16 md:grid-cols-3">
        {service.offerings.map((offering) => (
          <article key={offering.title} className="border border-line bg-panel p-5">
            <h2 className="font-serif text-2xl">{offering.title}</h2>
            <p className="mt-3 text-sm leading-6 text-mist">{offering.text}</p>
            <ul className="mt-4 space-y-2 text-sm text-cream/90">
              {offering.items.map((item) => (
                <li key={item} className="border-t border-line pt-2">{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>
      <CtaBand />
    </>
  )
}
