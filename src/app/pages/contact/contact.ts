import { Component } from '@angular/core';
import { site } from '../../content/site';
import { ContactForm } from '../../shared/contact-form/contact-form';
import { PageHero } from '../../shared/page-hero/page-hero';

@Component({
  selector: 'app-contact',
  imports: [PageHero, ContactForm],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class ContactPage {
  readonly site = site;
}
