import { TournamentType } from './../../../../interfaces/Config';
import { Component, inject, Input } from '@angular/core';
import { DeteleButtonComponent } from "../../../elements/delete-button/delete-button.component";
import { PhotoComponent } from "../../../photo/photo.component";
import { MatDialog } from '@angular/material/dialog';
import { BannersService } from '../../../../services/banners.service';
import { DialogComponent } from '../../../dialog/dialog.component';

@Component({
  selector: 'app-banner-card',
  imports: [DeteleButtonComponent, PhotoComponent],
  templateUrl: './banner-card.component.html',
  styleUrl: './banner-card.component.scss'
})
export class BannerCardComponent {
  /**
   * Dialog by ktoś nie zrobił czegoś głupiego
   */
  readonly dialog = inject(MatDialog);

  /**
   * Serwis banerów
   */
  readonly bannersService = inject(BannersService);

  /**
   * Baner do pokazania
   */
  @Input({required: true}) banner!: {type: TournamentType, url: string, theme: "light"|"dark"};

  /**
   * Usuwanie baneru
   */

  deleteBanner(){
    this.dialog.open(DialogComponent, {data: {title: "Jesteś pewien?", message: "Czy jesteś pewien że chcesz usunąć baner?"}}).afterClosed().subscribe((result:boolean) => {
      if(result)
        this.bannersService.deleteBaner(this.banner.url, this.banner.type);
    });
  }
}
