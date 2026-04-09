import { Component, computed, inject, Input } from '@angular/core';
import { Partner } from '../../interfaces/Partner';
import { ThemeService } from '../../services/theme.service';
import { NgOptimizedImage } from "@angular/common";

@Component({
  selector: 'app-partners',
  imports: [NgOptimizedImage],
  templateUrl: './partners.component.html',
  styleUrl: './partners.component.scss'
})
export class PartnersComponent {
  /**
   * Lista partnerów, domyślnie pusta
   */
  @Input() partners: Partner[] = [];

  /**
   * Motyw strony
   */
  readonly theme = inject(ThemeService);

  totalRatio = computed(() => {
    let sum = 0;
    this.partners.forEach((partner) => {
      sum += (partner.photoSize.width / partner.photoSize.height);
    })
    return sum;
  })
}
