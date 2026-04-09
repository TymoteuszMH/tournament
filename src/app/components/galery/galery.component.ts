import { Component, computed, inject } from '@angular/core';
import { PhotoComponent } from '../photo/photo.component';
import { MatTabsModule } from '@angular/material/tabs';
import { PhotosStore } from '../../store/photos.store';
import { MatAccordion, MatExpansionPanel, MatExpansionPanelHeader, MatExpansionPanelTitle } from "@angular/material/expansion";
import { ConfigStore } from '../../store/config.store';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { Photo, Photos } from '../../interfaces/Photo';

@Component({
    selector: 'app-galery',
    imports: [PhotoComponent, MatTabsModule, MatAccordion, MatExpansionPanel, MatExpansionPanelHeader, MatExpansionPanelTitle],
    templateUrl: './galery.component.html',
    styleUrl: './galery.component.scss'
})
/**
 * Galeria zdjęć
 */
export class GaleryComponent{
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
  photos = computed<Photos>(() => this.data()?.['photos']);

  /**
   * lista nazw turniejów ze zdjęciami
   */
  names = computed<string[]>(() => Object.keys(this.photos()));
}
