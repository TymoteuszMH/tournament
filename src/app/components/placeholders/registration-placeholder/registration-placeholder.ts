import { Component, inject } from '@angular/core';
import { ThemeService } from '../../../services/theme.service';
import { NgxSkeletonLoaderComponent } from "ngx-skeleton-loader";

@Component({
  selector: 'app-registration-placeholder',
  imports: [NgxSkeletonLoaderComponent],
  templateUrl: './registration-placeholder.html',
  styleUrl: './registration-placeholder.scss',
})
export class RegistrationPlaceholder {
  /**
   * Motyw strony
   */
  readonly theme = inject(ThemeService);
}
