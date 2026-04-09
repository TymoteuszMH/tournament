import { Component, inject, signal, WritableSignal } from '@angular/core';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatTableModule } from '@angular/material/table';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIcon } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { DialogComponent } from '../../dialog/dialog.component';
import { TournamentsStore } from '../../../store/tournaments.store';
import { AddTournamentDialogComponent } from './add-tournament-dialog/add-tournament-dialog.component';
import { ConfigStore } from '../../../store/config.store';
import { ConfigService } from '../../../services/config.service';
import { TournamentsService } from '../../../services/tournaments.service';
import { SpinnerComponent } from "../../elements/spinner.component";

@Component({
    selector: 'app-teams',
    imports: [MatExpansionModule, MatTableModule, MatInputModule, FormsModule, MatCheckboxModule, MatButtonModule, MatProgressSpinnerModule, MatIcon, SpinnerComponent],
    templateUrl: './teams.component.html',
    styleUrl: './teams.component.scss'
})
/**
 * Lista drużyn
 */
export class TeamsComponent {
  /**
   * Dane turniejów
   */
  readonly tournamentsStore = inject(TournamentsStore);

  /**
   * Serwis turniejów
   */
  readonly tournamentsService = inject(TournamentsService);

  /**
   * Obecne ustawienia
   */
  readonly config = inject(ConfigStore);

  /**
   * Serwis konfiguracji
   */
  readonly configService = inject(ConfigService);

  /**
   * Dialog do powstrzymania kogoś od głupich decyzji
   */
  readonly dialog = inject(MatDialog);

  /**
   * Stan pobierania
   */
  isDownloading:WritableSignal<boolean> = signal(false);

  /**
   * Otworzenie formularza dodawania turnieju
   */
  openForm(){
    this.dialog.open(AddTournamentDialogComponent).afterClosed().subscribe((res: string)=>{
      if(res)
        this.tournamentsService.addTournament(res);
    })
  }

  /**
   * Otworzenie dialogu usuwania turnieju
   */
  openDelete(title: string){
    this.dialog.open(DialogComponent, {data: {title: 'Jesteś pewien?', message: 'Czy na pewno chcesz usunąć turniej?'}}).afterClosed().subscribe((result:boolean) => {
      if(result){
        this.tournamentsService.deleteTorunament(title);
        if(this.config.currentTournament() == title){
          this.tournamentsService.resetCurrentConfig();
          this.configService.reloadConfig()
        }
      }
    });
  }

  /**
   * Pobieranie pliku excel z drużynami turnieju
   * @param title nazwa turnieju
   */
  downloadExcel(title: string){
    if(this.isDownloading())
      return;

    this.isDownloading.set(true);

    this.tournamentsService.getTournamentExcel(title).then(res => {
      const {blob, filename} = res;

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');

      link.href = url;
      link.download = filename;

      document.body.appendChild(link);
      link.click();

      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    }).finally(() => {
      this.isDownloading.set(false);
    });
  }

  /**
   * Włączanie elementu do pisania
   * @param element - element do włączenia
   */
  enableInput(element: HTMLInputElement){
    element.disabled = false;
    element.focus();
  }

  /**
   * Zapisywanie pola
   * @param title - nazwa drużyny
   * @param el - element w którym zaszła zmiana
   */
  saveField(title: string, el?: HTMLInputElement){
    if(el)
      el.disabled = true;

    const tournament = this.tournamentsStore.tournaments().find((tournament) => tournament.title = title);
    if(tournament)
      this.tournamentsService.updateTeam(title, tournament);
  }

  /**
   * Usuwanie drużyny
   * @param title - nazwa turnieju
   * @param teamName - nazwa drużyny do usunięcia
   */
  deleteTeam(title: string, teamName: string){
    this.dialog.open(DialogComponent, {data: {title: 'Jesteś pewien?', message: 'Czy na pewno chcesz usunąć drużynę?'}}).afterClosed().subscribe((result:any) => {
      if(result){
        this.tournamentsService.deleteTeam(title, teamName);
      }
    });
  }
}
