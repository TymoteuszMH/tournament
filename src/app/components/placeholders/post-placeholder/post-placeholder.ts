import { Component, inject } from '@angular/core';
import { NgxSkeletonLoaderComponent } from "ngx-skeleton-loader";
import { ThemeService } from '../../../services/theme.service';

@Component({
  selector: 'app-post-placeholder',
  imports: [NgxSkeletonLoaderComponent],
  templateUrl: './post-placeholder.html',
  styleUrl: './post-placeholder.scss',
})
export class PostPlaceholder {
  /**
   * Motyw strony
   */
  readonly theme = inject(ThemeService);
}
