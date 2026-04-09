import { isPlatformBrowser } from '@angular/common';
import { Inject, Injectable, PLATFORM_ID, signal, WritableSignal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
/**
 * Serwis zajmujący się kontrolą szerokości strony
 */
export class WidthService {
  /**
   * Aktualna szerokość
   */
  screenWidth: WritableSignal<number> = signal(0);

  /**
   * Event odnośnie zmiany szerokości strony
   */
  resizeListener: (() => void) | null = null;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    if (isPlatformBrowser(this.platformId)) {
      this.updateScreenSize();
      this.resizeListener = this.onResize.bind(this);
      window.addEventListener('resize', this.resizeListener);
    }
  }

  ngOnDestroy(): void {
    if (this.resizeListener) {
      window.removeEventListener('resize', this.resizeListener);
    }
  }

  /**
   * Aktualizowanie wielkości ekranu
   */
  updateScreenSize(): void {
    this.screenWidth.set(window.innerWidth);
  }

  /**
   * Bind do updateowania szerokości
   */
  onResize(): void {
    this.updateScreenSize();
  }
}
