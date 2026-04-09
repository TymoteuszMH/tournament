import { Component, computed, inject, Signal } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ConfigStore } from '../../store/config.store';
import { BannersStore } from '../../store/banners.store';
import { PostsComponent } from "../posts/posts.component";
import { TournamentType } from '../../interfaces/Config';
import { ThemeService } from '../../services/theme.service';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { Partner } from '../../interfaces/Partner';
import { PartnersComponent } from "../partners/partners.component";
import {CarouselComponent } from "ngx-carousel-ease"
import { SeoService } from '../../services/seo.service';
import { NgOptimizedImage } from "@angular/common";

@Component({
    selector: 'app-home',
    imports: [CarouselComponent, MatProgressSpinnerModule, PostsComponent, PartnersComponent, NgOptimizedImage],
    templateUrl: './home.component.html',
    styleUrl: './home.component.scss',
})
/**
 * Strona główna
 */
export class HomeComponent{
  /**
   * Konfiguracja strony
   */
  readonly config = inject(ConfigStore);

  /**
   * Motyw strony
   */
  readonly theme = inject(ThemeService);

  /**
   * Zdjęcia do karuzeli
   */
  readonly banners = inject(BannersStore);

  /**
   * Aktywna ścieżka angular
   */
  private route = inject(ActivatedRoute);

  /**
   * Dane ze ścieżki
   */
  private data = toSignal(this.route.data);

  /**
   * Widoczni Partnerzy
   */
  partners = computed<Partner[]>(() => this.data()?.['partners']);

  /**
   * Obecny typ zawodów
   */
  readonly currentBanners:Signal<string[]> = computed(()=>
    this.config.tournamentType() !== null ? this.banners[this.config.tournamentType() as TournamentType]()[this.theme.theme()] : []
  )

  constructor(){
    if(this.currentBanners()){
      inject(SeoService).setImageSeo({
        url: this.currentBanners()[0],
        width: 700,
        height: 300,
        format: 'jpg',
        fit: 'scale',
        alt: 'baner'
      })
    }
  }
}
