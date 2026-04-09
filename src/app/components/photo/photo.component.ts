import { afterNextRender, Component, inject, Input, signal, WritableSignal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common'
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialog } from '@angular/material/dialog';
import { PhotoModalComponent } from '../photo-modal/photo-modal.component';
import { SpinnerComponent } from "../elements/spinner.component";


@Component({
    selector: 'app-photo',
    imports: [NgOptimizedImage, MatProgressSpinnerModule, SpinnerComponent],
    templateUrl: './photo.component.html',
    styleUrl: './photo.component.scss'
})
/**
 * Zdjęcia z turnieju
 */
export class PhotoComponent{
  /**
   * URL zdjęcia
   */
  @Input ({ required: true }) url!: string;

  /**
   * Dialog do powiększenia zdjęcia
   */
  dialog = inject(MatDialog);

  /**
   * Status ładowania zdjęcia
   */
  loading: WritableSignal<boolean> = signal(true);

  constructor() {
    afterNextRender(() => {
      this.loading.set(false)
    });
  }

  /**
   * Powiększanie zdjęcia
   */
  openDialog() {
    this.dialog.open(PhotoModalComponent, {
      data: {
        src: this.url,
      },
    });
  }
}
