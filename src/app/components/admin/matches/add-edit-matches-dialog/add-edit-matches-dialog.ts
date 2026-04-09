import { TournamentsService } from './../../../../services/tournaments.service';
import { Component, effect, inject, resource, signal } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogActions, MatDialogClose, MatDialogContent, MatDialogRef, MatDialogTitle } from '@angular/material/dialog';
import { Match } from '../../../../interfaces/Match';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { ThemeService } from '../../../../services/theme.service';
import { disabled, form, FormField, required, validate } from '@angular/forms/signals';
import { MAT_DATE_LOCALE, provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import {MatTimepickerModule} from '@angular/material/timepicker';
import { MatSelectModule } from '@angular/material/select';
import { TeamsService } from '../../../../services/teams.service';
import { ConfigService } from '../../../../services/config.service';

@Component({
  selector: 'app-add-edit-matches-dialog',
  providers: [
    provideNativeDateAdapter(),
    {provide: MAT_DATE_LOCALE, useValue: 'pl-PL'},
  ],
  imports: [ReactiveFormsModule, FormsModule, MatButtonModule, MatSelectModule, MatDialogActions, MatDialogTitle, MatDialogContent, MatFormFieldModule, MatInputModule, MatDialogClose, MatExpansionModule, MatSlideToggleModule, MatDatepickerModule, MatTimepickerModule, FormField],
  templateUrl: './add-edit-matches-dialog.html',
  styleUrl: './add-edit-matches-dialog.scss',
})
export class AddEditMatchesDialog {
  /**
   * Opcjonalne dane meczu
   */
  readonly data ?= inject<Match>(MAT_DIALOG_DATA);

  /**
   * Odniesienie do samej siebie
   */
  readonly dialogRef = inject(MatDialogRef<AddEditMatchesDialog>);

  /**
   * Motyw strony
   */
  readonly theme = inject(ThemeService);

  /**
   * Serwis konfiguracji
   */
  readonly configService = inject(ConfigService)

  /**
   * Serwis turniejów
   */
  readonly tournamentsService = inject(TournamentsService);

  /**
   * Serwis drużyn
   */
  readonly teamsService = inject(TeamsService);

  /**
   * Nazwy turniejów
   */
  tournamentsResorces = resource({
    loader: () => this.tournamentsService.getTorunamentsNames()
  })

  /**
   * Model meczu
   */
  matchModel = signal<Match>({
    id: '',
    date: null,
    time: null,
    faze: 'eliminations',
    round: 0,
    tier: "mid",
    tournament: '',
    teamOne: {
      teamName: '',
      score: 0,
      isWinner: false
    },
    teamTwo: {
      teamName: '',
      score: 0,
      isWinner: false
    }
  });

  /**
   * Formularz meczu
   */
  matchForm = form<Match>(this.matchModel, (f) => {
    required(f.faze, { message: 'Faza jest wymagana!' });
    required(f.teamOne.teamName, { message: 'Nazwa drużyny jest wymagana!' });
    required(f.teamTwo.teamName, { message: 'Nazwa drużyny jest wymagana!' });
    validate(f.teamTwo.teamName, ({ value, valueOf }) => {
      if (value() === valueOf(f.teamOne.teamName))
        return { kind: 'same', message: 'Drużyna nie może grać sama ze sobą!' };

      return undefined;
    });

    validate(f.round, ({ value, valueOf }) => {
      if (valueOf(f.faze) === 'eliminations' && value() < 1)
        return { kind: 'required', message: 'Runda musi być minimum 1.' };

      return undefined;
    });

    validate(f.tier, ({ value, valueOf }) => {
      if ((valueOf(f.faze) === 'eliminations' || valueOf(f.faze) === 'finale')&& value() === undefined)
        return { kind: 'required', message: 'Dla eliminacji, tier jest wymagany!' };

      return undefined;
    });

    validate(f.round, ({value, valueOf}) => {
      if(valueOf(f.faze) === 'eliminations' && (value() < 1 || value() > 5))
        return { kind: 'wrong_value', message: 'Runda może być w przedziale 1-5!' };
      return undefined
    })

    disabled(f.tier, ({ valueOf }) => [1,5].includes(valueOf(f.round)));
    disabled(f.teamOne, ({ valueOf }) => !valueOf(f.tournament));
    disabled(f.teamTwo, ({ valueOf }) => !valueOf(f.tournament) || !f.teamOne.teamName);
  });


  /**
   * Nazwy turniejów
   */
  teamsResorces = resource({
    params: () => ({tournament: this.matchForm.tournament().value()}),
    loader: ({params}) => this.teamsService.getTeamsNames(params.tournament)
  });

  constructor(){
    this.matchForm.tournament().setControlValue(this.configService.config.currentTournament())

    if(this.data){
      this.matchForm().setControlValue({...this.data})
    }

    effect(() => {
      if(this.matchForm.round().value()){
        if([1,5].includes(this.matchForm.round().value()))
          this.matchForm.tier().setControlValue('mid')
        else if([2, 4].includes(this.matchForm.round().value()) && this.matchForm.tier().value() === 'mid')
          this.matchForm.tier().setControlValue('low');
      }
    })
  }

  /**
   * Akceptowanie zmian
   */
  onSubmit(){
    if(this.matchForm().valid()){
      this.dialogRef.close({
        ...this.matchForm().value(),
      });
    }
  }
}

