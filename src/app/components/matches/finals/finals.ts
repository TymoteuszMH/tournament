import { Component, computed, inject } from '@angular/core';
import { MatCardModule } from "@angular/material/card";
import { MatchesStore } from '../../../store/matches.store';
import { TranslateFazePipe } from '../../../pipes/translate-faze-pipe';
import { BracketCard } from "../bracket-card/bracket-card";

@Component({
  selector: 'app-finals',
  imports: [MatCardModule, TranslateFazePipe, BracketCard],
  templateUrl: './finals.html',
  styleUrl: './finals.scss',
})
export class Finals {
  readonly matchesStore = inject(MatchesStore);

  /**
   * Liczba bracketów do ćwierćfinałów
   */
  private readonly finalsBracketConfig: Record<string, { tier: string, count: number }[]> = {
    'quarterfinals': [{ tier: 'mid', count: 8 }],
    'semifinals': [{ tier: 'mid', count: 4 }],
    'finale': [{ tier: 'low', count: 1 }, { tier: 'high', count: 1 }],
  };

  /**
   * Tworzenie konkretnych bracketów
   */
  matchesBracket = computed(() => {
    return Object.entries(this.finalsBracketConfig).map(([faze, tiersConfig]) => {
      const tiers = tiersConfig.map(conf => {
        const existingMatches = this.matchesStore.currentMatches().filter(m => m.faze === faze && m.tier === conf.tier);

        const fullMatches = Array.from({ length: conf.count }, (_, i) => {
          return existingMatches[i] || null;
        });

        return {
          name: conf.tier,
          matches: fullMatches
        };
      });

      return {
        faze,
        tiers
      };
    });
  });
}
