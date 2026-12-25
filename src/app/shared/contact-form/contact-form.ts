import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { inquiryTypes, scales, sectors, site } from '../../content/site';

@Component({
  selector: 'app-contact-form',
  imports: [FormsModule],
  templateUrl: './contact-form.html',
  styleUrl: './contact-form.scss',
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
    region: '',
    inquiry: '',
    inquiryOther: '',
    sector: '',
    sectorOther: '',
    scale: '',
    details: '',
  };

  requireField(event: Event, label: string) {
    const field = event.target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
    if (field.validity.valueMissing) {
      field.setCustomValidity(`Please fill out ${label}.`);
      return;
    }
    if (field.validity.typeMismatch) {
      const name = label === 'Email' ? 'email address' : label;
      field.setCustomValidity(`Please enter a valid ${name}.`);
      return;
    }
    field.setCustomValidity('');
  }

  clearField(event: Event) {
    const field = event.target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
    field.setCustomValidity('');
  }

  submit() {
    const inquiry =
      this.fields.inquiry === 'Other' && this.fields.inquiryOther
        ? `Other enquiry — ${this.fields.inquiryOther}`
        : this.fields.inquiry;
    const sector =
      this.fields.sector === 'Other' && this.fields.sectorOther
        ? `Other sector — ${this.fields.sectorOther}`
        : this.fields.sector;
    const subject = `APTADAKSHA inquiry — ${inquiry || 'General'} — ${this.fields.name}`;
    const body = [
      `Name: ${this.fields.name}`,
      `Organisation: ${this.fields.organisation || '—'}`,
      `Email: ${this.fields.email}`,
      `Phone: ${this.fields.phone}`,
      `City and state: ${this.fields.region}`,
      `Inquiry: ${inquiry}`,
      `Sector: ${sector}`,
      `Project scale: ${this.fields.scale || '—'}`,
      '',
      this.fields.details,
    ].join('\n');

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    this.note = `Your email app should open a message to ${site.email}. The inquiry is sent only after you press send there.`;
  }
}
