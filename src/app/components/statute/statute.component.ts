import { Component, computed, inject } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { StatutePlaceholder } from "../placeholders/statute-placeholder/statute-placeholder";

@Component({
    selector: 'app-statute',
    templateUrl: './statute.component.html',
    styleUrl: './statute.component.scss',
    imports: [StatutePlaceholder],
})
/**
 * Regulamin
 */
export class StatuteComponent {
  /**
   * Aktywna ścieżka angular
   */
  private route = inject(ActivatedRoute);

  /**
   * Dane ze ścieżki
   */
  private data = toSignal(this.route.data);

  /**
   * Aktualny regulamin
   */
  statute = computed<string>(() => this.data()?.['statute']);

  /**
   * Sanitizer
   */
  readonly sanitizer = inject(DomSanitizer);

  /**
   * Tekst wyświetlany razem ze stylami na stronie
   */
  html = computed(()=>this.sanitizer.bypassSecurityTrustHtml(this.statute()))
}
