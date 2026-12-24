import { Link } from "react-router-dom"
import { posts } from "../content/posts"
import { capabilities, execution, industries, services, site, steps, ticker } from "../content/site"

export default function Home() {
  const loop = [...ticker, ...ticker]

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(224,196,138,0.16),transparent_42%)]" />
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[1.3fr_0.7fr] md:py-24">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-gold">India · Institutional coordination</p>
            <h1 className="mt-5 font-serif text-4xl leading-[1.15] md:text-6xl">
              Government liaisoning with a written record of the work.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-mist">
              {site.name} helps businesses and institutions move files, meetings, and internal coordination across public offices. Organisational support sits beside the liaison work, so the client’s own team can keep up.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="bg-gold px-5 py-3 text-sm font-semibold text-ink">
                Discuss a matter
              </Link>
              <Link to="/services" className="border border-line px-5 py-3 text-sm">
                View services
              </Link>
            </div>
          </div>
          <ol className="divide-y divide-line border border-line bg-panel/70">
            {services.map((service, index) => (
              <li key={service.slug}>
                <Link to={`/${service.slug}`} className="flex gap-4 px-4 py-3 hover:bg-panel-2">
                  <span className="text-xs text-gold">0{index + 1}</span>
                  <span className="text-sm">{service.title}</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="overflow-hidden border-b border-line py-3">
        <div className="ticker-track">
          {loop.map((item, index) => (
            <span key={`${item}-${index}`} className="px-6 text-xs uppercase tracking-[0.18em] text-mist">
              {item} ◆
            </span>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.18em] text-gold">Capabilities</p>
          <h2 className="mt-3 font-serif text-3xl md:text-4xl">Six ways a mandate is staffed</h2>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {capabilities.map((item) => (
            <article key={item.title} className="border border-line bg-panel p-5">
              <h3 className="font-serif text-xl">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-mist">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-panel">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-gold">The practice</p>
            <h2 className="mt-3 font-serif text-3xl">A counterpart for the file, not a slogan for the sector.</h2>
          </div>
          <div className="space-y-4 text-sm leading-7 text-mist">
            <p>
              Government-related work stalls when nobody owns the follow-up. Departments ask for papers. Counsel asks for facts. The project team hears a different version of both.
            </p>
            <p>
              {site.name} keeps one running brief: which office has the file, what was requested, who inside the client must answer, and what happens next. Where the work is internal rather than official, that same discipline is organisational support.
            </p>
            <Link to="/about" className="inline-block text-gold">
              About the practice
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-serif text-3xl">Services</h2>
          <Link to="/services" className="text-sm text-gold">All services</Link>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {services.map((service) => (
            <Link key={service.slug} to={`/${service.slug}`} className="border border-line p-5 hover:border-gold">
              <h3 className="font-serif text-2xl">{service.title}</h3>
              <p className="mt-3 text-sm leading-6 text-mist">{service.home}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="font-serif text-3xl">How an engagement runs</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-5">
            {steps.map((step) => (
              <li key={step.n} className="border border-line p-4">
                <p className="text-xs text-gold">{step.n}</p>
                <h3 className="mt-2 font-serif text-xl">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-mist">{step.text}</p>
              </li>
            ))}
          </ol>
          <Link to="/process" className="mt-6 inline-block text-sm text-gold">Read the process</Link>
        </div>
      </section>

      <section className="border-t border-line bg-panel">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="font-serif text-3xl">Industries</h2>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {industries.map((item) => (
              <article key={item.title} className="border border-line p-4">
                <h3 className="text-sm font-semibold">{item.title}</h3>
                <p className="mt-2 text-xs leading-5 text-mist">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-serif text-3xl">Where the work shows up</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {execution.map((item) => (
            <article key={item.title} className="border-t border-gold pt-4">
              <h3 className="font-serif text-xl">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-mist">{item.text}</p>
            </article>
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-xs leading-5 text-mist">{site.disclaimer}</p>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <div className="flex items-end justify-between">
            <h2 className="font-serif text-3xl">Insights</h2>
            <Link to="/updates" className="text-sm text-gold">All notes</Link>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {posts.slice(0, 4).map((post) => (
              <Link key={post.slug} to={`/updates/${post.slug}`} className="border border-line p-5 hover:border-gold">
                <p className="text-xs uppercase tracking-[0.14em] text-gold">{post.category} · {post.date}</p>
                <h3 className="mt-3 font-serif text-2xl">{post.title}</h3>
                <p className="mt-3 text-sm leading-6 text-mist">{post.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-panel">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="font-serif text-4xl">Tell us what the file is waiting on.</h2>
          <p className="mt-4 max-w-xl text-sm leading-6 text-mist">
            Email {site.email}. Response target: {site.response}.
          </p>
          <Link to="/contact" className="mt-6 inline-block bg-gold px-5 py-3 text-sm font-semibold text-ink">
            Prepare an inquiry
          </Link>
        </div>
      </section>
    </>
  )
}
