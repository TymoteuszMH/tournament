import { Component, Input } from '@angular/core';
import { Match } from '../../../interfaces/Match';
import { scroll as s } from './../../../services/utils';

@Component({
  selector: 'app-bracket-card',
  imports: [],
  templateUrl: './bracket-card.html',
  styleUrl: './bracket-card.scss',
})
export class BracketCard {
  @Input() match?: Match;
  @Input() areEliminations?: boolean;

  scroll = s;
}
