import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Seo } from '@practica11y/util';

@Component({
  selector: 'app-privacy-page',
  imports: [RouterLink],
  templateUrl: './privacy-page.html',
  styleUrl: './privacy-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PrivacyPage {
  constructor() {
    inject(Seo).update({
      title: 'Privacy Policy',
      description:
        'How Practica11y handles data: local progress storage, optional GitHub sync and anonymous, cookie-free usage statistics.',
      path: '/privacy',
    });
  }
}
