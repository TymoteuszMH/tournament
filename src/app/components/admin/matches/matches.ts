import { Component, computed, inject, resource, signal, WritableSignal } from '@angular/core';
import { MatIconModule } from "@angular/material/icon";
import { SpinnerComponent } from "../../elements/spinner.component";
import { MatDialog } from '@angular/material/dialog';
import { AddEditMatchesDialog } from './add-edit-matches-dialog/add-edit-matches-dialog';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { MatchesStore } from '../../../store/matches.store';
import { MatchesService } from '../../../services/matches.service';
import { Match } from '../../../interfaces/Match';
import { ConfigStore } from '../../../store/config.store';
import { MatchCard } from "./match-card/match-card";
import { MatchesFilters } from '../../../interfaces/MatchesFilters';
import { MatchesFilter } from "../../elements/elements/matches-filter/matches-filter";

@Component({
  selector: 'app-matches',
  imports: [MatFormFieldModule, MatInputModule, MatTableModule, MatSortModule, MatButtonModule, MatIconModule, MatCardModule, FormsModule, MatPaginatorModule, SpinnerComponent, MatMenuModule, MatchCard, MatchesFilter],
  templateUrl: './matches.html',
  styleUrl: './matches.scss',
})
export class Matches {
  /**
   * Dialog do powstrzymania kogoś od głupich decyzji
   */
  readonly dialog = inject(MatDialog);

  /**
   * Konfiguracja strony
   */
  readonly config = inject(ConfigStore)

  /**
   * Dane meczów
   */
  readonly matchesStore = inject(MatchesStore);

  /**
   * Serwis meczów
   */
  readonly matchesService = inject(MatchesService);

  /**
   * Aktywne filtry
   */
  filters:WritableSignal<MatchesFilters> = signal({
    team: "",
    faze: undefined,
    round: undefined,
    tier: undefined,
    date: undefined,
    tournament: this.config.currentTournament()
  });

  readonly filteredMatches = computed(() => {
    const matches = this.matchesStore.matches();
    const criteria = this.filters();

    return matches.filter(match => {
      let isDate = false;

      if(match.date && criteria.date){
        const date = new Date(match.date);
        isDate = date.getDate() === criteria.date.getDate() && date.getMonth() === criteria.date.getMonth() && date.getFullYear() === criteria.date.getFullYear();
      }

      return (
        (!criteria.team || match.teamOne.teamName.toLowerCase().includes(criteria.team.toLowerCase()) || match.teamTwo.teamName.toLowerCase().includes(criteria.team.toLowerCase())) &&
        (!criteria.faze || match.faze === criteria.faze) &&
        (!criteria.round || match.round.toString() === criteria.round) &&
        (!criteria.tier || match.tier === criteria.tier) &&
        (!criteria.date || isDate) &&
        (!criteria.tournament || match.tournament == criteria.tournament)
      );
    });
  });

  constructor(){
    this.matchesService.getAllMatches()
  }

  /**
   * Otwieranie formularza dodawania meczu
   */
  openForm(){
    this.dialog.open(AddEditMatchesDialog).afterClosed().subscribe((res: Match)=>{
      if(res)
        this.matchesService.addMatch(res)
    })
  }
}
