import { ChangeDetectionStrategy, Component, Inject, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogActions, MatDialogClose, MatDialogTitle, MatDialogContent, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ThemeService } from '../../services/theme.service';

@Component({
    selector: 'app-dialog',
    imports: [MatButtonModule, MatDialogActions, MatDialogClose, MatDialogTitle, MatDialogContent],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './dialog.component.html',
    styleUrl: './dialog.component.scss'
})

/**
 * Dialog zgody
 */
export class DialogComponent {
  /**
   * Odniesienie do samej siebie
   */
  readonly dialogRef = inject(MatDialogRef<DialogComponent>);

  /**
   * Motyw strony
   */
  readonly theme = inject(ThemeService);

  /**
   * Nazwa i wiadomość do dialogu
   */
  data: {message: string, title: string} = inject(MAT_DIALOG_DATA);
}
