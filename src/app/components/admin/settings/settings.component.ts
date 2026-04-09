import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { formatDate } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { DialogComponent } from '../../dialog/dialog.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule } from '@angular/forms';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { ConfigStore } from '../../../store/config.store';
import { Config } from '../../../interfaces/Config';
import { ConfigService } from '../../../services/config.service';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
    selector: 'app-settings',
    imports: [MatInputModule, MatFormFieldModule, MatButtonModule, MatSlideToggleModule, MatSelectModule, FormsModule, MatDatepickerModule],
    templateUrl: './settings.component.html',
    styleUrl: './settings.component.scss',
    providers: [provideNativeDateAdapter()],
    changeDetection: ChangeDetectionStrategy.OnPush
})
/**
 * Ustawienia strony
 */
export class SettingsComponent {
  /**
   * Ścieżka angular
   */
  readonly route = inject(ActivatedRoute);

  /**
   * Dane ścieżki
   */
  readonly data = toSignal(this.route.data);

  /**
   * Dane konfiguracji strony
   */
  readonly configStore = inject(ConfigStore);

  /**
   * Serwis konfiguracji strony
   */
  readonly configService = inject(ConfigService)

  /**
   * Dialog by zatrzymać kogoś od głupich decyzji
   */
  readonly dialog = inject(MatDialog);

  /**
   * Nazwy turniejów
   */
  tournamentsNames = computed<string[]>(() => this.data()?.['tournamentsNames']);

  /**
   * Funkcja pomocnicza do zamiany string na number
   * @param {string} value - tekst do zamiany
   * @returns {number} liczba lub NaN
   */
  stringToNum = (value: string): number => Number(value);

  /**
   * Zatwierdzanie zmian
   * @param config - konfiguracja do zapisania
   */
  submit(config: Config){
    this.dialog.open(DialogComponent, {data: {title: 'Jesteś pewien?', message: 'Czy na pewno chcesz zapisać?'}}).afterClosed().subscribe((result:any) => {
      if(result)
        this.configService.saveConfig(config);
    });
  }

  /**
   * Zmiana daty na amerykański system
   * @param date - data w polskim systemie
   * @returns data w amerykańskim systemie
   */
  dateRefactor(date: string){
    return formatDate(date, 'yyyy-MM-dd', "en-US")
  }
}
