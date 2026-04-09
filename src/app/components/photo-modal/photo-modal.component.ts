import { NgOptimizedImage } from '@angular/common';
import { Component, inject } from '@angular/core';
import { 
  MAT_DIALOG_DATA,
  MatDialogContent } from '@angular/material/dialog';

@Component({
    selector: 'app-photo-modal',
    imports: [MatDialogContent, NgOptimizedImage],
    templateUrl: './photo-modal.component.html',
    styleUrl: './photo-modal.component.scss'
})
/**
 * Wyświetlanie powiększonego zdjęcia
 */
export class PhotoModalComponent {
  /**
   * Zdjęcie do wyświetlenia
   */
  data = inject(MAT_DIALOG_DATA);
}
