import { Component, inject, Input } from '@angular/core';
import { DeteleButtonComponent } from "../../../elements/delete-button/delete-button.component";
import { Photo } from '../../../../interfaces/Photo';
import { PhotosService } from '../../../../services/photos.service';
import { PhotoComponent } from "../../../photo/photo.component";
import { DialogComponent } from '../../../dialog/dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { FormsModule } from "@angular/forms";

@Component({
  selector: 'app-photo-card',
  imports: [DeteleButtonComponent, PhotoComponent, FormsModule],
  templateUrl: './photo-card.component.html',
  styleUrl: './photo-card.component.scss'
})

/**
 * Wyświetlanie zdjęcia w panelu admina
 */
export class PhotoCardComponent {
  /**
   * Zdjęcie do wyświetlenia
   */
  @Input() photo!: Photo;

  /**
   * Typ turnieju
   */
  @Input() type!: string;

  /**
   * Serwis zdjęć
   */
  readonly service = inject(PhotosService)

  /**
   * Dialog by ktoś nie zrobił czegoś głupiego
   */
  readonly dialog = inject(MatDialog);

  deletePhoto(){
    this.dialog.open(DialogComponent, {data: {title: "Jesteś pewien?", message: "Czy jesteś pewien że chcesz usunąć zdjęcie?"}}).afterClosed().subscribe((result:boolean) => {
      if(result)
        this.service.deletePhoto(this.photo, this.type)
    });
  }
}
