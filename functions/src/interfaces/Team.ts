import { Player } from "./Player";

export interface Team{
  teamName: string,
  createdAt: string | null,
  players: Player[]
}
