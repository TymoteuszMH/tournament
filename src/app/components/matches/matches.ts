import { Component } from '@angular/core';
import { MatCardModule } from "@angular/material/card";
import { Eliminations } from "./eliminations/eliminations";
import { MatTabGroup, MatTab } from '@angular/material/tabs';
import { Finals } from "./finals/finals";
import { MatDivider } from "@angular/material/divider";
import { MatchesList } from "./matches-list/matches-list";

@Component({
  selector: 'app-matches',
  imports: [MatCardModule, Eliminations, MatTabGroup, MatTab, Finals, MatDivider, MatchesList],
  templateUrl: './matches.html',
  styleUrl: './matches.scss',
})
export class Matches {
}
