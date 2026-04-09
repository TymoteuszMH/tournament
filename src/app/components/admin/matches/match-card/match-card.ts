import { Component, inject, Input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';
import { ThemeService } from '../../../../services/theme.service';
import { MatDialog } from '@angular/material/dialog';
import { Match } from '../../../../interfaces/Match';
import { AddEditMatchesDialog } from '../add-edit-matches-dialog/add-edit-matches-dialog';
import { MatchesService } from '../../../../services/matches.service';
import { DialogComponent } from '../../../dialog/dialog.component';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-match-card',
  imports: [MatCardModule, MatButtonModule, MatIcon, DatePipe],
  templateUrl: './match-card.html',
  styleUrl: './match-card.scss',
})
export class MatchCard {
  /**
   * Motyw strony
   */
  readonly theme = inject(ThemeService);

  /**
   * Dialog by ktoś nie zrobił czegoś głupiego
   */
  readonly dialog = inject(MatDialog);

  /**
   * Mecz do pokazania
   */
  @Input() match!: Match;

  /**
   * Serwis meczy
   */
  readonly matchesService = inject(MatchesService);

  /**
   * Otwieranie formularza z edycją mecz
   */
  openEdit(){
    this.dialog.open(AddEditMatchesDialog, {data: this.match}).afterClosed().subscribe((res: Match) => {
      if(res)
        this.matchesService.updateMatch(this.match.id, res);
    });
  }

  /**
   * Usuwanie mecz
   */
  deleteMatch(){
    this.dialog.open(DialogComponent, {data: {title: "Jesteś pewien?", message: "Czy jesteś pewien że chcesz usunąć mecz?"}}).afterClosed().subscribe((res: boolean) => {
      if(res)
        this.matchesService.deleteMatch(this.match.id);
    });
  }
}
