export interface TournamentsState{
  loading: boolean;
  tournaments: Tournament[]
}

export interface Tournament{
  title: string;
  teams: Team[];
  createdAt: string;
}

export interface Player{
  captain?: boolean,
  nick: string,
  email: string
}

export interface Team{
  teamName: string,
  createdAt: string | null,
  players: Player[]
}