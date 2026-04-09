import { Component, inject } from '@angular/core';
import { NgxSkeletonLoaderComponent } from "ngx-skeleton-loader";
import { ThemeService } from '../../../services/theme.service';

@Component({
  selector: 'app-statute-placeholder',
  imports: [NgxSkeletonLoaderComponent],
  templateUrl: './statute-placeholder.html',
  styleUrl: './statute-placeholder.scss',
})
export class StatutePlaceholder {
  /**
   * Motyw strony
   */
  readonly theme = inject(ThemeService);
}
