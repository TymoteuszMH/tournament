import { MatButtonModule } from '@angular/material/button';
import { Component, Input } from '@angular/core';
import { Match } from '../../../../interfaces/Match';
import { MatCardModule } from '@angular/material/card';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-match-card',
  imports: [MatCardModule, DatePipe, MatButtonModule],
  templateUrl: './match-card.html',
  styleUrl: './match-card.scss',
})
export class MatchCard {
  /**
   * Mecz do pokazania
   */
  @Input() match!: Match;

  /**
   * Sprawdzanie czy mecz jest dziś
   * @param {Date|string} date data meczu
   * @returns {boolean} czy mecz jest dziś
   */
  isToday(date: Date | string): boolean{
    const today = new Date(Date.now())
    const search = new Date(date)

    return search.getDate() === today.getDate() && search.getMonth() === today.getMonth() && search.getFullYear() === today.getFullYear();
  }
}
