import { parseDate } from './../../services/utils';
import {Component, inject, signal, WritableSignal} from '@angular/core';
import {FormBuilder, Validators, FormsModule, ReactiveFormsModule, FormControl} from '@angular/forms';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatStepperModule} from '@angular/material/stepper';
import {MatButtonModule} from '@angular/material/button';
import {MatRadioModule} from '@angular/material/radio';
import {MatCheckboxModule} from '@angular/material/checkbox';
import { WidthService } from '../../services/width-service.service';
import { Player, Team } from '../../interfaces/Tournament';
import { DatePipe } from '@angular/common';
import { ConfigStore } from '../../store/config.store';
import { RouterLink } from "@angular/router";
import { TeamsService } from '../../services/teams.service';
import { MatDialog } from '@angular/material/dialog';
import { DialogComponent } from '../dialog/dialog.component';
import { CanLeave } from '../../interfaces/CanLeave';
import { RegistrationPlaceholder } from "../placeholders/registration-placeholder/registration-placeholder";
import * as utils from "../../services/utils"

@Component({
    selector: 'app-registration',
    imports: [
      MatRadioModule,
      MatButtonModule,
      MatStepperModule,
      FormsModule,
      ReactiveFormsModule,
      MatFormFieldModule,
      MatInputModule,
      MatCheckboxModule,
      RouterLink,
      RegistrationPlaceholder,
    ],
    templateUrl: './registration.component.html',
    styleUrl: './registration.component.scss',
})

/**
 * Rejestracja drużyny
 */
export class RegistrationComponent implements CanLeave {
  /**
   * Form Builder
   */
  private _formBuilder = inject(FormBuilder);

  /**
   * Dialog do powstrzymania kogoś od głupich decyzji
   */
  readonly dialog = inject(MatDialog);

  /**
   * Konfiguracja strony
   */
  readonly config = inject(ConfigStore);

  /**
   * Serwis drużyn
   */
  readonly teamsService = inject(TeamsService);

  /**
   * Aktualna liczba drużyn
   */
  teamsCount = signal<number|undefined>(undefined);

  /**
   * Serwis z szerokością strony
   */
  width: WidthService = inject(WidthService);

  /**
   * Obecna data
   */
  dateNow = Date.now()

  /**
   * Status wysłania drużyny
   */
  sent:WritableSignal<boolean> = signal(false);

  /**
   * Ładowanie wysyłania
   */
  sending:WritableSignal<boolean> = signal(false);

  /**
   * 1. pole: użytkownik musi być kapitanem
   */
  isCapitan = new FormControl(true, Validators.required);

  /**
   * 2. pole: nazwa drużyny
   */
  teamName = new FormControl('', Validators.required);

  /**
   * Pola 3-8: Lista graczy
   */
  players = [
    this._formBuilder.group({
      email: ['', [Validators.required, Validators.pattern('^[0-9]{6}@student\.uwm\.edu\.pl$')]],
      nick: ['', [Validators.required]],
    }),
    this._formBuilder.group({
      email: ['', [Validators.required, Validators.pattern('^[0-9]{6}@student\.uwm\.edu\.pl$')]],
      nick: ['', [Validators.required]],
    }),
    this._formBuilder.group({
      email: ['', [Validators.required, Validators.pattern('^[0-9]{6}@student\.uwm\.edu\.pl$')]],
      nick: ['', [Validators.required]],
    }),
    this._formBuilder.group({
      email: ['', [Validators.required, Validators.pattern('^[0-9]{6}@student\.uwm\.edu\.pl$')]],
      nick: ['', [Validators.required]],
    }),
    this._formBuilder.group({
      email: ['', [Validators.required, Validators.pattern('^[0-9]{6}@student\.uwm\.edu\.pl$')]],
      nick: ['', [Validators.required]],
    }),
    this._formBuilder.group({
      email: ['', Validators.pattern('^[0-9]{6}@student\.uwm\.edu\.pl$')],
      nick: [''],
    })
  ]

  /**
   * 9. pole: zgoda na regulamin
   */
  statement = new FormControl(false, Validators.required);

  parseDate = utils.parseDate;

  constructor(){
    this.teamsService.getNumberOfTeams(this.config.currentTournament()).then((res) => {
      this.teamsCount.set(res)
    })
  }

  /**
   * Powstrzymanie przed zmianą podstrony
   * @returns {boolean} decyzja użytkownika
   */
  canLeave() {
    if (this.sent() || this.teamName.value == "" ) {
      return true;
    }

    return this.dialog
      .open(DialogComponent, {
        data: {
          title: 'Jesteś pewien?',
          message: 'Masz niezapisane zmiany. Czy na pewno chcesz opuścić stronę?'
        }
      })
      .afterClosed();
  }

  /**
   * Wysyłanie zgłoszenia
   */
  send(){
    this.sending.set(true)
    let playersArray:Player[] = []

    this.players.forEach((player, index) => {
      playersArray.push({
        email: player.controls.email.value!,
        nick: player.controls.nick.value!,
        captain: index == 0 ? true : false
      })
    });

    let dateFormat = new DatePipe('en-US');

    let form: Team = {
      teamName: this.teamName.value!,
      createdAt: dateFormat.transform(Date.now(), 'dd-MM-y, h:mm a'),
      players: playersArray
    }

    this.teamsService.addTeam(this.config.currentTournament(), form, this.config.teamsLimit())
      .then(()=>this.sent.set(true))
      .finally(()=>this.sending.set(false));
  }
}
