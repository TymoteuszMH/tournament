export interface MatchTeam{
  teamName: string;
  score: number;
  isWinner: boolean;
}

export type Faze = "eliminations"|"quarterfinals"|"semifinals"|"finale";

export interface Match{
  id: string;
  date: string|Date|null;
  time: string|Date|null;
  faze: Faze;

  round: number;
  tier: "low"|"mid"|"high"

  tournament: string
  teamOne: MatchTeam;
  teamTwo: MatchTeam;
}


export interface MatchesState{
  loading: boolean;
  matches: Match[];
  currentMatches: Match[];
}
