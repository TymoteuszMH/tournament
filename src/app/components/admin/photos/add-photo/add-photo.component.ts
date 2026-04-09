import { Component, inject, Input } from '@angular/core';
import { TournamentType } from '../../../../interfaces/Config';
import { PhotosService } from '../../../../services/photos.service';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-add-photo',
  imports: [MatIcon],
  templateUrl: './add-photo.component.html',
  styleUrl: './add-photo.component.scss'
})

/**
 * Przycisk dodawania nowego zdjęcia
 */
export class AddPhotoComponent {
  /**
   * Typ turnieju
   */
  @Input() type!: string;

  /**
   * Serwis zdjęć
   */
  readonly service = inject(PhotosService)

  /**
   * event przy przeciaganiu
   * @param event - event przeciągania
   */
  onDragOver(event: Event) {
    event.preventDefault();
  }

  /**
   * Wyrzucanie plików
   * @param event - przeciągnięte dane
   */
  onDropSuccess(event: DragEvent) {
    event.preventDefault();
    if(!event.dataTransfer)
      return;

    this.addPhotos(event.dataTransfer.files);
  }

  /**
   * Zapisywanie zdjęć do firebase i listy zdjęć
   * @param event - element domeny do dodawania zdjęć
   */
  onPhotoSelected(event: Event){
    event.preventDefault();

    const target = event.target as HTMLInputElement

    console.log(target)

    if(!target || !target.files)
      return;

    this.addPhotos(target.files);
  }

  addPhotos(files: FileList){
    this.service.addPhotos(Array.from(files), this.type)
  }
}
