import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { StatuteService } from '../services/statute.service';
import { ConfigStore } from '../store/config.store';
import { TournamentType } from '../interfaces/Config';

/**
 * Resolver regulaminu dla użytkownika, pobiera obecny regulamin
 * @returns {string} regulamin
 */
export const statuteResolver: ResolveFn<string> = async (route, state) => {
  const config = inject(ConfigStore);

  if(config.tournamentType() === null)
    throw new Error("Config error")

  return await inject(StatuteService).getStatute(config.tournamentType() as TournamentType);
};

/**
 * Resolver regulaminu dla admina, pobiera wszystkie regulaminy
 * @returns {{[x in TournamentType]: string}} listę regulaminów
 */
export const adminStatuteResolver: ResolveFn<{[x in TournamentType]: string}> = async (route, state) => {
  return await inject(StatuteService).getStatutes();
};
