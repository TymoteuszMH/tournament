import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { ConfigStore } from '../store/config.store';
import { TeamsService } from '../services/teams.service';

export const teamsCountResolver: ResolveFn<number> = (route, state) => {
  const config = inject(ConfigStore);
  const teamsService = inject(TeamsService);

  return teamsService.getNumberOfTeams(config.currentTournament());
};
