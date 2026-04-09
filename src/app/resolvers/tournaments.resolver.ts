import { ResolveFn } from '@angular/router';
import { TournamentsService } from '../services/tournaments.service';
import { inject } from '@angular/core';

/**
 * Resolver listy turniejów i użytkowików dla admina, pobiera wszystkie turnieje
 * @returns {boolean} stan czy się udało
 */
export const tournamentsResolver: ResolveFn<boolean> = async (route, state) => {
  return await inject(TournamentsService).getTorunaments().then(()=>true).catch(()=>false);
};
