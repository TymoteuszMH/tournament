import { inject } from "@angular/core";
import { ResolveFn } from "@angular/router";
import { MatchesService } from "../services/matches.service";
import { ConfigStore } from "../store/config.store";

/**
 * Resolver meczy, pobiera wszystkie mecze
 * @returns {boolean} stan czy się udało
 */
export const matchesResolver: ResolveFn<boolean> = async () => {
  return await inject(MatchesService).getMatches(inject(ConfigStore).currentTournament()).then(() => true).catch(()=>false);
};

/**
 * Resolver meczy, pobiera wszystkie mecze
 * @returns {boolean} stan czy się udało
 */
export const adminMatchesResolver: ResolveFn<boolean> = async () => {
  return await inject(MatchesService).getAllMatches().then(() => true).catch(()=>false);
};
