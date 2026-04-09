import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogContent, MatDialogActions, MatDialogRef, MatDialogTitle } from "@angular/material/dialog";
import { MatFormField, MatInputModule, MatLabel } from "@angular/material/input";
import { ThemeService } from '../../../../services/theme.service';

@Component({
  selector: 'app-add-tournament-dialog',
  imports: [MatDialogContent, MatDialogTitle, MatDialogActions, MatButtonModule, MatFormField, MatLabel, MatInputModule],
  templateUrl: './add-tournament-dialog.component.html',
  styleUrl: './add-tournament-dialog.component.scss'
})

/**
 * Formularz dodawania turnieju
 */
export class AddTournamentDialogComponent {
  /**
   * Motyw strony
   */
  readonly theme = inject(ThemeService);

  /**
   * Referencja do samej siebie
   */
  readonly dialogRef = inject(MatDialogRef<AddTournamentDialogComponent>);
}
