import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { posts } from '../content/posts';
import { capabilities, execution, industries, services, site, steps, ticker } from '../content/site';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  template: `
    <section class="relative overflow-hidden border-b border-line">
      <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(224,196,138,0.16),transparent_42%)]"></div>
      <div class="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[1.3fr_0.7fr] md:py-24">
        <div>
          <p class="text-xs uppercase tracking-[0.22em] text-gold">India · Institutional coordination</p>
          <h1 class="mt-5 font-serif text-4xl leading-[1.15] md:text-6xl">
            Government liaisoning with a written record of the work.
          </h1>
          <p class="mt-6 max-w-xl text-base leading-7 text-mist">
            {{ site.name }} helps businesses and institutions move files, meetings, and internal coordination across public offices. Organisational support sits beside the liaison work, so the client’s own team can keep up.
          </p>
          <div class="mt-8 flex flex-wrap gap-3">
            <a routerLink="/contact" class="bg-gold px-5 py-3 text-sm font-semibold text-ink">Discuss a matter</a>
            <a routerLink="/services" class="border border-line px-5 py-3 text-sm">View services</a>
          </div>
        </div>
        <ol class="divide-y divide-line border border-line bg-panel/70">
          @for (service of services; track service.slug; let index = $index) {
            <li>
              <a [routerLink]="'/' + service.slug" class="flex gap-4 px-4 py-3 hover:bg-panel-2">
                <span class="text-xs text-gold">0{{ index + 1 }}</span>
                <span class="text-sm">{{ service.title }}</span>
              </a>
            </li>
          }
        </ol>
      </div>
    </section>

    <div class="overflow-hidden border-b border-line py-3">
      <div class="ticker-track">
        @for (item of loop; track $index) {
          <span class="px-6 text-xs uppercase tracking-[0.18em] text-mist">{{ item }} ◆</span>
        }
      </div>
    </div>

    <section class="mx-auto max-w-6xl px-5 py-16">
      <div class="max-w-2xl">
        <p class="text-xs uppercase tracking-[0.18em] text-gold">Capabilities</p>
        <h2 class="mt-3 font-serif text-3xl md:text-4xl">Six ways a mandate is staffed</h2>
      </div>
      <div class="mt-8 grid gap-4 md:grid-cols-3">
        @for (item of capabilities; track item.title) {
          <article class="border border-line bg-panel p-5">
            <h3 class="font-serif text-xl">{{ item.title }}</h3>
            <p class="mt-3 text-sm leading-6 text-mist">{{ item.text }}</p>
          </article>
        }
      </div>
    </section>

    <section class="border-y border-line bg-panel">
      <div class="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2">
        <div>
          <p class="text-xs uppercase tracking-[0.18em] text-gold">The practice</p>
          <h2 class="mt-3 font-serif text-3xl">A counterpart for the file, not a slogan for the sector.</h2>
        </div>
        <div class="space-y-4 text-sm leading-7 text-mist">
          <p>
            Government-related work stalls when nobody owns the follow-up. Departments ask for papers. Counsel asks for facts. The project team hears a different version of both.
          </p>
          <p>
            {{ site.name }} keeps one running brief: which office has the file, what was requested, who inside the client must answer, and what happens next. Where the work is internal rather than official, that same discipline is organisational support.
          </p>
          <a routerLink="/about" class="inline-block text-gold">About the practice</a>
        </div>
      </div>
    </section>

    <section class="mx-auto max-w-6xl px-5 py-16">
      <div class="flex items-end justify-between gap-4">
        <h2 class="font-serif text-3xl">Services</h2>
        <a routerLink="/services" class="text-sm text-gold">All services</a>
      </div>
      <div class="mt-8 grid gap-4 md:grid-cols-2">
        @for (service of services; track service.slug) {
          <a [routerLink]="'/' + service.slug" class="border border-line p-5 hover:border-gold">
            <h3 class="font-serif text-2xl">{{ service.title }}</h3>
            <p class="mt-3 text-sm leading-6 text-mist">{{ service.home }}</p>
          </a>
        }
      </div>
    </section>

    <section class="border-t border-line">
      <div class="mx-auto max-w-6xl px-5 py-16">
        <h2 class="font-serif text-3xl">How an engagement runs</h2>
        <ol class="mt-8 grid gap-4 md:grid-cols-5">
          @for (step of steps; track step.n) {
            <li class="border border-line p-4">
              <p class="text-xs text-gold">{{ step.n }}</p>
              <h3 class="mt-2 font-serif text-xl">{{ step.title }}</h3>
              <p class="mt-2 text-sm leading-6 text-mist">{{ step.text }}</p>
            </li>
          }
        </ol>
        <a routerLink="/process" class="mt-6 inline-block text-sm text-gold">Read the process</a>
      </div>
    </section>

    <section class="border-t border-line bg-panel">
      <div class="mx-auto max-w-6xl px-5 py-16">
        <h2 class="font-serif text-3xl">Industries</h2>
        <div class="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          @for (item of industries; track item.title) {
            <article class="border border-line p-4">
              <h3 class="text-sm font-semibold">{{ item.title }}</h3>
              <p class="mt-2 text-xs leading-5 text-mist">{{ item.text }}</p>
            </article>
          }
        </div>
      </div>
    </section>

    <section class="mx-auto max-w-6xl px-5 py-16">
      <h2 class="font-serif text-3xl">Where the work shows up</h2>
      <div class="mt-8 grid gap-4 md:grid-cols-3">
        @for (item of execution; track item.title) {
          <article class="border-t border-gold pt-4">
            <h3 class="font-serif text-xl">{{ item.title }}</h3>
            <p class="mt-2 text-sm leading-6 text-mist">{{ item.text }}</p>
          </article>
        }
      </div>
      <p class="mt-8 max-w-3xl text-xs leading-5 text-mist">{{ site.disclaimer }}</p>
    </section>

    <section class="border-t border-line">
      <div class="mx-auto max-w-6xl px-5 py-16">
        <div class="flex items-end justify-between">
          <h2 class="font-serif text-3xl">Insights</h2>
          <a routerLink="/updates" class="text-sm text-gold">All notes</a>
        </div>
        <div class="mt-8 grid gap-4 md:grid-cols-2">
          @for (post of posts; track post.slug) {
            <a [routerLink]="'/updates/' + post.slug" class="border border-line p-5 hover:border-gold">
              <p class="text-xs uppercase tracking-[0.14em] text-gold">{{ post.category }} · {{ post.date }}</p>
              <h3 class="mt-3 font-serif text-2xl">{{ post.title }}</h3>
              <p class="mt-3 text-sm leading-6 text-mist">{{ post.excerpt }}</p>
            </a>
          }
        </div>
      </div>
    </section>

    <section class="border-t border-line bg-panel">
      <div class="mx-auto max-w-6xl px-5 py-16">
        <h2 class="font-serif text-4xl">Tell us what the file is waiting on.</h2>
        <p class="mt-4 max-w-xl text-sm leading-6 text-mist">Email {{ site.email }}. Response target: {{ site.response }}.</p>
        <a routerLink="/contact" class="mt-6 inline-block bg-gold px-5 py-3 text-sm font-semibold text-ink">Prepare an inquiry</a>
      </div>
    </section>
  `,
})
export class HomePage {
  readonly site = site;
  readonly services = services;
  readonly capabilities = capabilities;
  readonly steps = steps;
  readonly industries = industries;
  readonly execution = execution;
  readonly posts = posts.slice(0, 4);
  readonly loop = [...ticker, ...ticker];
}
