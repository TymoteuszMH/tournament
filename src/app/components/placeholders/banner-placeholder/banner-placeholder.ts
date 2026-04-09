import { Component, inject } from '@angular/core';
import { ThemeService } from '../../../services/theme.service';
import { NgxSkeletonLoaderComponent } from "ngx-skeleton-loader";

@Component({
  selector: 'app-banner-placeholder',
  imports: [NgxSkeletonLoaderComponent],
  templateUrl: './banner-placeholder.html',
  styleUrl: './banner-placeholder.scss',
})
export class BannerPlaceholder {
  /**
   * Motyw strony
   */
  readonly theme = inject(ThemeService);
}
