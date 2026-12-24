import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { inquiryTypes, scales, sectors, site } from '../content/site';

@Component({
  selector: 'app-contact-form',
  imports: [FormsModule],
  template: `
    <form ngNativeValidate (ngSubmit)="submit()" class="space-y-5">
      <div class="grid gap-5 md:grid-cols-2">
        <label class="block text-sm">
          Full name
          <input class="mt-2 w-full border border-line bg-ink px-3 py-2 text-sm text-cream outline-none focus:border-gold" name="name" [(ngModel)]="fields.name" required autocomplete="name" />
        </label>
        <label class="block text-sm">
          Organisation
          <input class="mt-2 w-full border border-line bg-ink px-3 py-2 text-sm text-cream outline-none focus:border-gold" name="organisation" [(ngModel)]="fields.organisation" autocomplete="organization" />
        </label>
        <label class="block text-sm">
          Email
          <input class="mt-2 w-full border border-line bg-ink px-3 py-2 text-sm text-cream outline-none focus:border-gold" type="email" name="email" [(ngModel)]="fields.email" required autocomplete="email" />
        </label>
        <label class="block text-sm">
          Phone
          <input class="mt-2 w-full border border-line bg-ink px-3 py-2 text-sm text-cream outline-none focus:border-gold" type="tel" name="phone" [(ngModel)]="fields.phone" required autocomplete="tel" />
        </label>
        <label class="block text-sm">
          Service region
          <input class="mt-2 w-full border border-line bg-ink px-3 py-2 text-sm text-cream outline-none focus:border-gold" name="region" [(ngModel)]="fields.region" required />
        </label>
        <label class="block text-sm">
          Inquiry type
          <select class="mt-2 w-full border border-line bg-ink px-3 py-2 text-sm text-cream outline-none focus:border-gold" name="inquiry" [(ngModel)]="fields.inquiry" required>
            <option value="">Select</option>
            @for (item of inquiryTypes; track item) {
              <option [value]="item">{{ item }}</option>
            }
          </select>
        </label>
        <label class="block text-sm">
          Sector
          <select class="mt-2 w-full border border-line bg-ink px-3 py-2 text-sm text-cream outline-none focus:border-gold" name="sector" [(ngModel)]="fields.sector" required>
            <option value="">Select</option>
            @for (item of sectors; track item) {
              <option [value]="item">{{ item }}</option>
            }
          </select>
        </label>
        <label class="block text-sm">
          Estimated project scale
          <select class="mt-2 w-full border border-line bg-ink px-3 py-2 text-sm text-cream outline-none focus:border-gold" name="scale" [(ngModel)]="fields.scale">
            <option value="">Select</option>
            @for (item of scales; track item) {
              <option [value]="item">{{ item }}</option>
            }
          </select>
        </label>
      </div>
      <label class="block text-sm">
        Project details
        <textarea class="mt-2 min-h-36 w-full border border-line bg-ink px-3 py-2 text-sm text-cream outline-none focus:border-gold" name="details" [(ngModel)]="fields.details" required></textarea>
      </label>
      <p class="text-xs leading-5 text-mist">
        Submit opens a message in your email app addressed to {{ site.email }}. Nothing is stored on this website.
      </p>
      <button type="submit" class="bg-gold px-5 py-3 text-sm font-semibold text-ink">Prepare email</button>
      @if (note) {
        <p class="text-sm text-gold" role="status">{{ note }}</p>
      }
    </form>
  `,
})
export class ContactForm {
  readonly site = site;
  readonly inquiryTypes = inquiryTypes;
  readonly sectors = sectors;
  readonly scales = scales;
  note = '';
  fields = {
    name: '',
    organisation: '',
    email: '',
    phone: '',
    region: 'India',
    inquiry: '',
    sector: '',
    scale: '',
    details: '',
  };

  submit() {
    const subject = `APTADAKSHA inquiry — ${this.fields.inquiry || 'General'} — ${this.fields.name}`;
    const body = [
      `Name: ${this.fields.name}`,
      `Organisation: ${this.fields.organisation || '—'}`,
      `Email: ${this.fields.email}`,
      `Phone: ${this.fields.phone}`,
      `Region: ${this.fields.region}`,
      `Inquiry: ${this.fields.inquiry}`,
      `Sector: ${this.fields.sector}`,
      `Project scale: ${this.fields.scale || '—'}`,
      '',
      this.fields.details,
    ].join('\n');

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    this.note = `Your email app should open a message to ${site.email}. The inquiry is sent only after you press send there.`;
  }
}
