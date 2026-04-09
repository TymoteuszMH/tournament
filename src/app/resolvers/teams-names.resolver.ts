import { inject } from '@angular/core';
import { TournamentsService } from '../services/tournaments.service';
import { ResolveFn } from '@angular/router';

/**
 * Nazwy turniejów dla edycji konfiguracji
 * @returns {string[]} nazwy turniejów
 */
export const teamsNamesResolver: ResolveFn<string[]> = async (route, state) => {
  return await inject(TournamentsService).getTorunamentsNames();
};
