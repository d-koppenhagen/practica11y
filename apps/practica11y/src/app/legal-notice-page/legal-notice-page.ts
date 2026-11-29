import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Seo } from '@practica11y/util';

@Component({
  selector: 'app-legal-notice-page',
  templateUrl: './legal-notice-page.html',
  styleUrl: './legal-notice-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LegalNoticePage {
  constructor() {
    inject(Seo).update({
      title: 'Legal Notice',
      description: 'Legal notice (Impressum) of Practica11y.',
      path: '/legal-notice',
    });
  }
}
