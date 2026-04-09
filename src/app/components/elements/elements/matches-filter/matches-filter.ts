import { Component, Input, WritableSignal } from '@angular/core';
import { MatInputModule } from "@angular/material/input";
import { MatchesFilters } from '../../../../interfaces/MatchesFilters';
import { MatSelectModule } from "@angular/material/select";
import { MatExpansionModule } from "@angular/material/expansion";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MAT_DATE_LOCALE, provideNativeDateAdapter } from '@angular/material/core';
import { MatIcon } from "@angular/material/icon";
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-matches-filter',
  imports: [MatInputModule, MatSelectModule, MatExpansionModule, MatDatepickerModule, MatButtonModule, MatIcon],
  providers: [
    provideNativeDateAdapter(),
    {provide: MAT_DATE_LOCALE, useValue: 'pl-PL'},
  ],
  templateUrl: './matches-filter.html',
  styleUrl: './matches-filter.scss',
})
export class MatchesFilter {
  @Input() filters!: WritableSignal<MatchesFilters>;

  /**
   * Zmiana wartości filtrów
   * @param field pole do zmienienia
   * @param value wartość pola
   */
  handleOnChange(field: keyof MatchesFilters, value: any){
    const newFilters: MatchesFilters = {...this.filters(), [field]: value};
    this.filters.set(newFilters);
  }

  /**
   * Zmiana daty ze stringa na Date
   * @param value wartość daty w formacie DD.MM.YYYY
   */
  handleDate(value: string){
    const fullDate = value.split(".");
    const date = new Date();

    date.setDate(Number(fullDate[0]))
    date.setMonth(Number(fullDate[1]) - 1);
    date.setFullYear(Number(fullDate[2]));

    this.handleOnChange('date', date);
  }

  /**
   * Czyszczenie filtrów
   */
  clearFilters(){
    this.filters.set({
      ...this.filters(),
      team: "",
      faze: undefined,
      round: undefined,
      tier: undefined,
      date: undefined,
    })
  }
}
