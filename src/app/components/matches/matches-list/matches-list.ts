import { Component, computed, inject } from '@angular/core';
import { MatchCard } from "./match-card/match-card";
import { MatchesStore } from '../../../store/matches.store';
import { SpinnerComponent } from "../../elements/spinner.component";
import { MatchesService } from '../../../services/matches.service';

@Component({
  selector: 'app-matches-list',
  imports: [MatchCard, SpinnerComponent],
  templateUrl: './matches-list.html',
  styleUrl: './matches-list.scss',
})
export class MatchesList {
  readonly matchesStore = inject(MatchesStore);
  readonly matchesService = inject(MatchesService);

  matches = computed(() => this.matchesService.sortByDate(this.matchesStore.currentMatches()))
}
