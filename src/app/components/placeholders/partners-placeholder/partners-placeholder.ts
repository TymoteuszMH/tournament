import { Component, inject } from '@angular/core';
import { ThemeService } from '../../../services/theme.service';
import { PartnerPlaceholder } from "../partner-placeholder/partner-placeholder";

@Component({
  selector: 'app-partners-placeholder',
  imports: [PartnerPlaceholder],
  templateUrl: './partners-placeholder.html',
  styleUrl: './partners-placeholder.scss',
})
export class PartnersPlaceholder {
  /**
   * Motyw strony
   */
  readonly theme = inject(ThemeService);
}
