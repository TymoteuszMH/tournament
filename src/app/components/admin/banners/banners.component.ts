import { Component, inject } from '@angular/core';
import { BannersStore } from '../../../store/banners.store';
import { MatTab, MatTabGroup } from "@angular/material/tabs";
import { MatIcon } from "@angular/material/icon";
import { MatDialog } from '@angular/material/dialog';
import { BannerFormComponent } from './banner-form/banner-form.component';
import { BannersService } from '../../../services/banners.service';
import { SpinnerComponent } from '../../elements/spinner.component';
import { BannerCardComponent } from "./banner-card/banner-card.component";

@Component({
  selector: 'app-banners',
  imports: [MatTab, MatTabGroup, MatIcon, SpinnerComponent, BannerCardComponent],
  templateUrl: './banners.component.html',
  styleUrl: './banners.component.scss'
})
export class BannersComponent {
  /**
   * Dane banerów
   */
  readonly bannersStore = inject(BannersStore);

  /**
   * Serwis banerów
   */
  readonly bannersService = inject(BannersService);

  /**
   * Dialog by ktoś nie zrobił czegoś głupiego
   */
  readonly dialog = inject(MatDialog);

  /**
   * Otwieranie formularza by dodać nowy baner
   */
  openForm(type: "LoL"|"CS2"){
    this.dialog.open(BannerFormComponent, {disableClose: true}).afterClosed().subscribe((result:{file: File, theme: "light"|"dark"}) => {
      if(result)
        this.bannersService.addBaner(result.file, type, result.theme);
    });
  }
}
