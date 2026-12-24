import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { posts } from '../content/posts';
import { faqs, industries, services, site, steps } from '../content/site';
import { ContactForm } from '../shared/contact-form';
import { CtaBand } from '../shared/cta-band';
import { PageHero } from '../shared/page-hero';

@Component({
  selector: 'app-about',
  imports: [PageHero, CtaBand],
  template: `
    <app-page-hero
      kicker="About"
      title="A liaison practice with an internal operating brief."
      lede="APTADAKSHA works with businesses, project teams, and families who need a steady counterpart for public offices and for their own advisers."
    />
    <section class="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2">
      <div class="space-y-4 text-sm leading-7 text-mist">
        <p>
          The work starts from the file. Which office has it, what was asked, and what the client can actually produce. Meetings are arranged when they serve that file, not as a substitute for it.
        </p>
        <p>
          Organisational support is the other half. Complex matters fail inside the company as often as they fail at the counter. A tracker, a weekly review, and a handover note are part of the mandate.
        </p>
        <p>
          Counsel remains counsel. APTADAKSHA does not hold client funds and does not offer regulated investment advice. Where those professions are required, we coordinate around them.
        </p>
      </div>
      <aside class="border border-line bg-panel p-6">
        <h2 class="font-serif text-2xl">At a glance</h2>
        <dl class="mt-4 space-y-4 text-sm">
          <div>
            <dt class="text-gold">Email</dt>
            <dd class="mt-1">{{ site.email }}</dd>
          </div>
          <div>
            <dt class="text-gold">Phone</dt>
            <dd class="mt-1">{{ site.phone }}</dd>
          </div>
          <div>
            <dt class="text-gold">Offices</dt>
            <dd class="mt-1">{{ site.locations }}</dd>
          </div>
          <div>
            <dt class="text-gold">Response</dt>
            <dd class="mt-1">{{ site.response }}</dd>
          </div>
        </dl>
      </aside>
    </section>
    <app-cta-band />
  `,
})
export class AboutPage {
  readonly site = site;
}

@Component({
  selector: 'app-founder',
  imports: [PageHero],
  template: `
    <app-page-hero
      kicker="Founder"
      title="Founder"
      lede="The name and biography will be published on this page. Until then, this is the role the founder holds in the practice."
    />
    <section class="mx-auto max-w-3xl space-y-4 px-5 py-16 text-sm leading-7 text-mist">
      <p>
        The founder is the principal for scope and for declining work. New matters are accepted only when the practice can staff the follow-up and stay inside the limits described on this site.
      </p>
      <p>
        Client leadership speaks to the founder when a mandate changes, when a conflict appears, or when a matter should stop. Day-to-day file movement sits with the coordinator named in the engagement.
      </p>
      <p>
        A photograph, a name, and a short biography will replace this note once they are confirmed. No biography is invented in the meantime.
      </p>
    </section>
  `,
})
export class FounderPage {}

@Component({
  selector: 'app-services',
  imports: [PageHero, RouterLink],
  template: `
    <app-page-hero
      kicker="Services"
      title="Liaisoning, coordination, and the internal desk that keeps both moving."
      lede="Six practices. Capital raising is not one of them. Organisational support is."
    />
    <section class="mx-auto grid max-w-6xl gap-4 px-5 py-16 md:grid-cols-2">
      @for (service of services; track service.slug) {
        <a [routerLink]="'/' + service.slug" class="border border-line p-6 hover:border-gold">
          <h2 class="font-serif text-2xl">{{ service.title }}</h2>
          <p class="mt-3 text-sm leading-6 text-mist">{{ service.summary }}</p>
        </a>
      }
      <a routerLink="/services/single-window-clearance" class="border border-line bg-panel p-6 hover:border-gold md:col-span-2">
        <h2 class="font-serif text-2xl">Single window clearance</h2>
        <p class="mt-3 text-sm leading-6 text-mist">
          How to read a state single-window process without treating the portal clock as a promise.
        </p>
      </a>
    </section>
  `,
})
export class ServicesPage {
  readonly services = services;
}

@Component({
  selector: 'app-single-window',
  imports: [PageHero, CtaBand],
  template: `
    <app-page-hero
      kicker="Services"
      title="Single window clearance"
      lede="State single-window systems gather several approvals into one front door. The approvals themselves still sit with different offices."
    />
    <section class="mx-auto grid max-w-6xl gap-4 px-5 py-16 md:grid-cols-2">
      @for (point of points; track point.title) {
        <article class="border border-line p-5">
          <h2 class="font-serif text-2xl">{{ point.title }}</h2>
          <p class="mt-3 text-sm leading-6 text-mist">{{ point.text }}</p>
        </article>
      }
    </section>
    <app-cta-band />
  `,
})
export class SingleWindowPage {
  readonly points = [
    { title: 'What the portal shows', text: 'An indicative path and a list of departments. It is a map, not a decision.' },
    { title: 'What starts the clock', text: 'A complete application. A missing drawing or NOC means the published number of days has not begun.' },
    { title: 'Where files wait', text: 'Between two departments, or inside the company, on a document nobody has been asked for in writing.' },
    { title: 'How we use it', text: 'We build a dependency list from the portal and from the live queries, then follow those items.' },
  ];
}

@Component({
  selector: 'app-industries',
  imports: [PageHero],
  template: `
    <app-page-hero
      kicker="Industries"
      title="Sectors where multi-office files are normal."
      lede="The practice is defined by the kind of coordination, not by a single industry licence."
    />
    <section class="mx-auto grid max-w-6xl gap-4 px-5 py-16 sm:grid-cols-2">
      @for (item of industries; track item.title) {
        <article class="border border-line p-5">
          <h2 class="font-serif text-2xl">{{ item.title }}</h2>
          <p class="mt-3 text-sm leading-6 text-mist">{{ item.text }}</p>
        </article>
      }
    </section>
  `,
})
export class IndustriesPage {
  readonly industries = industries;
}

@Component({
  selector: 'app-process',
  imports: [PageHero, CtaBand],
  template: `
    <app-page-hero
      kicker="Process"
      title="Five steps, with a refusal available at step two."
      lede="The sequence is the same for a permission file and for an organisational desk. The documents change."
    />
    <ol class="mx-auto max-w-3xl space-y-4 px-5 py-16">
      @for (step of steps; track step.n) {
        <li class="grid grid-cols-[auto_1fr] gap-4 border border-line p-5">
          <span class="font-serif text-2xl text-gold">{{ step.n }}</span>
          <div>
            <h2 class="font-serif text-2xl">{{ step.title }}</h2>
            <p class="mt-2 text-sm leading-6 text-mist">{{ step.text }}</p>
          </div>
        </li>
      }
    </ol>
    <app-cta-band />
  `,
})
export class ProcessPage {
  readonly steps = steps;
}

@Component({
  selector: 'app-faq',
  imports: [PageHero],
  template: `
    <app-page-hero kicker="FAQ" title="Questions that should be answered before a mandate starts." />
    <section class="mx-auto max-w-3xl space-y-3 px-5 py-16">
      @for (item of faqs; track item.q) {
        <details class="border border-line p-4">
          <summary class="cursor-pointer font-medium">{{ item.q }}</summary>
          <p class="mt-3 text-sm leading-6 text-mist">{{ item.a }}</p>
        </details>
      }
    </section>
  `,
})
export class FaqPage {
  readonly faqs = faqs;
}

@Component({
  selector: 'app-reports',
  imports: [PageHero],
  template: `
    <app-page-hero
      kicker="Reports"
      title="Papers produced inside a mandate."
      lede="These are working documents for a client, not a public research series. Nothing here is a downloadable market report."
    />
    <section class="mx-auto grid max-w-6xl gap-4 px-5 py-16 md:grid-cols-3">
      @for (report of reports; track report.title) {
        <article class="border border-line p-5">
          <h2 class="font-serif text-2xl">{{ report.title }}</h2>
          <p class="mt-3 text-sm leading-6 text-mist">{{ report.text }}</p>
        </article>
      }
    </section>
  `,
})
export class ReportsPage {
  readonly reports = [
    { title: 'File status note', text: 'A two-page picture of open queries, owners, and the next office. Issued during an engagement.' },
    { title: 'Dependency brief', text: 'Which approval waits on which document. Prepared before a workplan is agreed.' },
    { title: 'Handover pack', text: 'Index, chronology, and contact map when a mandate ends or a team changes.' },
  ];
}

@Component({
  selector: 'app-media',
  imports: [PageHero],
  template: `
    <app-page-hero
      kicker="Media"
      title="Press enquiries"
      lede="Write to the published email with the outlet, the deadline, and the question. There is no separate press office."
    />
    <section class="mx-auto max-w-3xl space-y-4 px-5 py-16 text-sm leading-7 text-mist">
      <p>
        APTADAKSHA does not distribute client matters for comment. A request that needs a client’s consent will be declined unless that consent already exists.
      </p>
      <p>
        Email <a class="text-gold" [href]="'mailto:' + site.email">{{ site.email }}</a>. Put “Media” in the subject line.
      </p>
    </section>
  `,
})
export class MediaPage {
  readonly site = site;
}

@Component({
  selector: 'app-contact',
  imports: [PageHero, ContactForm],
  template: `
    <app-page-hero
      kicker="Contact"
      title="Discuss a requirement"
      lede="The form prepares an email on your own computer. It does not send anything until you press send in your email app."
    />
    <section class="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-[1fr_280px]">
      <app-contact-form />
      <aside class="h-fit border border-line bg-panel p-5 text-sm leading-6">
        <p class="text-xs uppercase tracking-[0.16em] text-gold">Direct</p>
        <p class="mt-3"><a class="text-cream hover:text-gold" [href]="'mailto:' + site.email">{{ site.email }}</a></p>
        <p class="mt-2 text-mist">{{ site.phone }}</p>
        <p class="mt-2 text-mist">{{ site.locations }}</p>
        <p class="mt-4 text-mist">{{ site.response }}</p>
      </aside>
    </section>
  `,
})
export class ContactPage {
  readonly site = site;
}

@Component({
  selector: 'app-privacy',
  imports: [PageHero],
  template: `
    <app-page-hero kicker="Legal" title="Privacy" />
    <article class="mx-auto max-w-3xl space-y-4 px-5 py-16 text-sm leading-7 text-mist">
      <p>
        This website does not create accounts and does not store the contact form. When you submit the form, your browser opens an email to {{ site.email }}. The message then travels through whatever email service you use.
      </p>
      <p>
        Pages may be served through a hosting network that keeps ordinary connection logs, such as address and time, to operate and protect the site. Those logs are not used here to build a marketing profile.
      </p>
      <p>
        Do not send passwords, identity numbers, or papers that a department has marked confidential through the public form. An engagement, once accepted, will set a separate channel for those documents.
      </p>
      <p>To ask what correspondence we hold, write to {{ site.email }}.</p>
    </article>
  `,
})
export class PrivacyPage {
  readonly site = site;
}

@Component({
  selector: 'app-terms',
  imports: [PageHero],
  template: `
    <app-page-hero kicker="Legal" title="Terms" />
    <article class="mx-auto max-w-3xl space-y-4 px-5 py-16 text-sm leading-7 text-mist">
      <p>
        The pages on this site describe the practice. They are not an offer to act, and they are not advice on a particular file. A mandate exists only when both sides have agreed its scope.
      </p>
      <p>{{ site.disclaimer }}</p>
      <p>You may not copy the site design or text for another firm’s website. You may link to public pages.</p>
      <p>
        These terms are governed by the laws of India. Courts at the place of the firm’s principal office, once published, have jurisdiction, subject to any mandatory rule that says otherwise.
      </p>
    </article>
  `,
})
export class TermsPage {
  readonly site = site;
}

@Component({
  selector: 'app-updates',
  imports: [PageHero, RouterLink],
  template: `
    <app-page-hero
      kicker="Insights"
      title="Notes from the practice."
      lede="Short explanations of how files, desks, and timelines actually behave. These are not a news wire."
    />
    <section class="mx-auto grid max-w-6xl gap-4 px-5 py-16 md:grid-cols-2">
      @for (post of posts; track post.slug) {
        <a [routerLink]="'/updates/' + post.slug" class="border border-line p-5 hover:border-gold">
          <p class="text-xs uppercase tracking-[0.14em] text-gold">{{ post.category }} · {{ post.date }}</p>
          <h2 class="mt-3 font-serif text-2xl">{{ post.title }}</h2>
          <p class="mt-3 text-sm leading-6 text-mist">{{ post.excerpt }}</p>
        </a>
      }
    </section>
  `,
})
export class UpdatesPage {
  readonly posts = posts;
}
