import { Team } from "./Team";

export interface Tournament{
  title: string;
  teams: Team[];
  createdAt: string;
}
