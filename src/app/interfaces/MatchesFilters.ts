import { Faze } from "./Match";

export interface MatchesFilters{
  team?: string;
  faze?: Faze;
  round?: string;
  tier?: "low"|"mid"|"high"
  date?: Date;
  tournament: string
}
