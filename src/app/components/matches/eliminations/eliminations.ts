import { Component, computed, inject } from '@angular/core';
import { MatchesStore } from '../../../store/matches.store';
import { MatCardModule } from '@angular/material/card';
import { BracketCard } from '../bracket-card/bracket-card';

@Component({
  selector: 'app-eliminations',
  imports: [MatCardModule, BracketCard],
  templateUrl: './eliminations.html',
  styleUrl: './eliminations.scss',
})
export class Eliminations {
  readonly matchesStore = inject(MatchesStore);

  /**
   * Brackety do systemu szwajcarskiego
   */
  private readonly bracketConfig: Record<number, { tier: string, count: number }[]> = {
    1: [{ tier: 'mid', count: 8 }],
    2: [{ tier: 'high', count: 4 }, { tier: 'low', count: 4 }],
    3: [{ tier: 'high', count: 2 }, { tier: 'mid', count: 4 }, { tier: 'low', count: 2 }],
    4: [{ tier: 'high', count: 3 }, { tier: 'low', count: 3 }],
    5: [{ tier: 'mid', count: 3 }]
  };

  /**
   * Stworzenie bracketów
   */
  matchesBracket = computed(() => {
    return Object.entries(this.bracketConfig).map(([roundStr, tiersConfig]) => {
      const roundNum = parseInt(roundStr);

      const tiers = tiersConfig.map(conf => {
        const existingMatches = this.matchesStore.currentMatches().filter(m => m.round === roundNum && m.tier === conf.tier);

        const fullMatches = Array.from({ length: conf.count }, (_, i) => {
          return existingMatches[i] || null;
        });

        return {
          name: conf.tier,
          matches: fullMatches
        };
      });

      return {
        roundNumber: roundNum,
        isSpecial: roundNum === 1 || roundNum === 5,
        tiers
      };
    });
  });
}
