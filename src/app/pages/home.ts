import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { posts } from '../content/posts';
import { capabilities, execution, industries, services, site, steps, ticker } from '../content/site';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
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
