import { onCall } from 'firebase-functions/v2/https';
import { getTeamsLength } from './teamsLenght';
import { getTournamentExcel } from './getTournamentExcel';
export { sitemap } from './sitemap';

export const teamsLength = onCall({cors: true}, getTeamsLength);
export const tournamentExcel = onCall({cors: true}, getTournamentExcel);
