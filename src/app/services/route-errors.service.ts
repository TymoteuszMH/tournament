import { isPlatformBrowser } from '@angular/common';
import { inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { NavigationError, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})

/**
 * Serwis do wykrywania błędów z ładowaniem podstron
 */
export class RouteErrorsService {
  /**
   * Router
   */
  private router = inject(Router);

  /**
   * ID platformy
   */
  private platformId = inject(PLATFORM_ID);

  /**
   * Ostatni url
   */
  private lastFailedUrl = signal('');

  /**
   * Stan błędów
   */
  isError = signal(false);

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      this.router.events.subscribe(event => {
        if (event instanceof NavigationError) {
          this.lastFailedUrl.set(event.url);
          this.isError.set(true);
        }
      });
    }
  }

  /**
   * Odświeżenie strony
   */
  retryNavigation() {
    if (this.lastFailedUrl()) {
      this.router.navigateByUrl(this.lastFailedUrl());
    }
  }
}
