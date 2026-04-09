import { Directive, HostListener, inject } from "@angular/core";
import { DialogComponent } from "../components/dialog/dialog.component";
import { Router } from "@angular/router";
import { MatDialog } from "@angular/material/dialog";
import { ConfigStore } from "../store/config.store";

@Directive({
  selector: 'a[spaLink]',
  standalone: true,
})

/**
 * Dyrektywa do zamiany href w routerlink
 */
export class SpaLinkDirective {
  /**
   * Router
   */
  private router = inject(Router);

  /**
   * Event zmieniania strony
   * @param {MouseEvent} event wciśnięcie miejsca ze zmianą podstrony
   * @returns
   */
  @HostListener('click', ['$event'])
  onClick(event: MouseEvent) {
    const anchor = (event.target as HTMLElement).closest('a');
    if (!anchor) return;

    if (
      event.button !== 0 ||
      event.ctrlKey ||
      event.metaKey ||
      anchor.target === '_blank'
    ) {
      return;
    }

    const href = anchor.getAttribute('href');
    if (!href) return;

    event.preventDefault();

    this.router.navigateByUrl(href);
  }
}
