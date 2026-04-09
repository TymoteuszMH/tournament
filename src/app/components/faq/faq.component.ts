import { Component, computed, inject } from '@angular/core';
import { Faq } from '../../interfaces/Faq';
import { MatAccordion, MatExpansionPanel, MatExpansionPanelHeader, MatExpansionPanelTitle } from "@angular/material/expansion";
import { DomSanitizer } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { SpaLinkDirective } from '../../directives/spa-link.directive';

@Component({
  selector: 'app-faq',
  imports: [MatAccordion, MatExpansionPanel, MatExpansionPanelHeader, MatExpansionPanelTitle, SpaLinkDirective],
  templateUrl: './faq.component.html',
  styleUrl: './faq.component.scss'
})
export class FaqComponent {
  /**
   * Sanitizer
   */
  readonly sanitizer = inject(DomSanitizer);

  /**
   * Aktywna ścieżka angular
   */
  private route = inject(ActivatedRoute);

  /**
   * Dane ze ścieżki
   */
  private data = toSignal(this.route.data);

  /**
   * Pytania i odpowiedzi
   */
  faqs = computed<Faq[]>(() => this.data()?.['faqs']);

  /**
   * Formatowanie stringa do html
   * @param {string} text odpowiedź do sformatowania do html
   */
  formatToHtml(text: string){
    return this.sanitizer.bypassSecurityTrustHtml(text)
  }
}
