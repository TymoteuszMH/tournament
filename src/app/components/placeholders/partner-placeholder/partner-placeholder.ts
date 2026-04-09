import { Component, inject } from '@angular/core';
import { NgxSkeletonLoaderComponent } from "ngx-skeleton-loader";
import { ThemeService } from '../../../services/theme.service';

@Component({
  selector: 'app-partner-placeholder',
  imports: [NgxSkeletonLoaderComponent],
  templateUrl: './partner-placeholder.html',
  styleUrl: './partner-placeholder.scss',
})
export class PartnerPlaceholder {
  /**
   * Motyw strony
   */
  readonly theme = inject(ThemeService);
}
