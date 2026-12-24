import { Routes } from '@angular/router';
import { HomePage } from './pages/home';
import {
  AboutPage,
  ContactPage,
  FaqPage,
  FounderPage,
  IndustriesPage,
  MediaPage,
  PrivacyPage,
  ProcessPage,
  ReportsPage,
  ServicesPage,
  SingleWindowPage,
  TermsPage,
  UpdatesPage,
} from './pages/info';
import { NotFoundPage } from './pages/not-found';
import { ServicePage } from './pages/service-page';
import { UpdateArticlePage } from './pages/update-article';

export const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'about', component: AboutPage },
  { path: 'founder', component: FounderPage },
  { path: 'services', component: ServicesPage },
  { path: 'services/single-window-clearance', component: SingleWindowPage },
  { path: 'industries', component: IndustriesPage },
  { path: 'process', component: ProcessPage },
  { path: 'faq', component: FaqPage },
  { path: 'reports', component: ReportsPage },
  { path: 'media', component: MediaPage },
  { path: 'contact', component: ContactPage },
  { path: 'privacy', component: PrivacyPage },
  { path: 'terms', component: TermsPage },
  { path: 'updates', component: UpdatesPage },
  { path: 'updates/:slug', component: UpdateArticlePage },
  { path: ':slug', component: ServicePage },
  { path: '**', component: NotFoundPage },
];
