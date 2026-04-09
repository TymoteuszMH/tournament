import { Component, computed, inject } from '@angular/core';
import { PhotosStore } from '../../../store/photos.store';
import { MatTabsModule } from '@angular/material/tabs';
import { PhotoCardComponent } from "./photo-card/photo-card.component";
import { AddPhotoComponent } from "./add-photo/add-photo.component";
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatAccordion, MatExpansionPanel, MatExpansionPanelHeader, MatExpansionPanelTitle, MatExpansionPanelDescription } from "@angular/material/expansion";
import { ConfigStore } from '../../../store/config.store';

@Component({
  selector: 'app-photos',
  imports: [MatTabsModule, PhotoCardComponent, AddPhotoComponent, MatAccordion, MatExpansionPanel, MatExpansionPanelHeader, MatExpansionPanelTitle, MatExpansionPanelDescription],
  templateUrl: './photos.component.html',
  styleUrl: './photos.component.scss'
})
export class PhotosComponent {
  /**
   * Dane zdjęć
   */
  photoStore = inject(PhotosStore);

  /**
   * Konfiguracja strony
   */
  config = inject(ConfigStore);

  /**
   * Ścieżka angular
   */
  readonly route = inject(ActivatedRoute);

  /**
   * Dane ścieżki
   */
  readonly data = toSignal(this.route.data);

  /**
   * Nazwy turniejów
   */
  tournamentsNames = computed<string[]>(() => this.data()?.['tournamentsNames']);

  /**
   * Nieistniejące, ale istniejące turnieje
   */
  legacyTournamentsNames = computed<string[]>(() => {
    const legacy = []
    for (const key in this.photoStore.photos()){
      if(!this.tournamentsNames().includes(key))
        legacy.push(key);
    }
    return legacy;
  });

  /**
   * Pełna lista
   */
  names = computed<string[]>(() => [...this.tournamentsNames(), ...this.legacyTournamentsNames()]);
}
