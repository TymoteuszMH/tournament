import { isPlatformBrowser } from '@angular/common';
import { Inject, Injectable, PLATFORM_ID, signal, WritableSignal } from '@angular/core';
import { Theme } from '../interfaces/Theme';

@Injectable({
  providedIn: 'root'
})
/**
 * Serwis z motywem strony
 */
export class ThemeService {
  /**
   * Motyw strony: light(jasny) / dark(ciemny)
   */
  theme:WritableSignal<Theme> = signal("light")

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  /**
   * Ładowanie zapisanego
   */
  loadTheme(){
    if (isPlatformBrowser(this.platformId)) {
      if(localStorage.getItem('theme'))
        this.theme.set(localStorage.getItem('theme') as Theme);
      this.getBody()
    }
  }

  /**
   * Zmiana motywu strony
   */
  change(){
    this.theme() == 'dark' ? this.theme.set("light") : this.theme.set("dark");
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('theme', this.theme())
    }
    this.getBody()
  }

  /**
   * Dodawanie/usuwanie klasy z elementu <body>
   */
  getBody(){
    if(this.theme() == 'dark'){
      document.getElementById('html')?.classList.add('dark');
    }else{
      document.getElementById('html')?.classList.remove('dark')
    }
  }
}
