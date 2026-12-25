import { Component } from '@angular/core';
import { PageHero } from '../../shared/page-hero/page-hero';

@Component({
  selector: 'app-reports',
  imports: [PageHero],
  templateUrl: './reports.html',
  styleUrl: './reports.scss',
})
export class ReportsPage {
  readonly reports = [
    { title: 'File status note', text: 'A two-page picture of open queries, owners, and the next office. Issued during an engagement.' },
    { title: 'Dependency brief', text: 'Which approval waits on which document. Prepared before a workplan is agreed.' },
    { title: 'Handover pack', text: 'Index, chronology, and contact map when a mandate ends or a team changes.' },
  ];
}
