import { CdkDrag, CdkDragHandle } from '@angular/cdk/drag-drop';
import { Component, inject, Input } from '@angular/core';
import { MatCardModule } from "@angular/material/card";
import { EditPartnerFormResult, Partner } from '../../../../interfaces/Partner';
import { ThemeService } from '../../../../services/theme.service';
import { MatCheckboxModule } from "@angular/material/checkbox";
import { MatButtonModule } from '@angular/material/button';
import { PartnersService } from '../../../../services/partners.service';
import { MatDialog } from '@angular/material/dialog';
import { PartnerFormComponent } from '../partner-form/partner-form.component';
import { DialogComponent } from '../../../dialog/dialog.component';
import { FormsModule } from '@angular/forms';
import { MatIcon } from "@angular/material/icon";

@Component({
  selector: 'app-partner-card',
  imports: [CdkDrag, CdkDragHandle, FormsModule, MatCardModule, MatCheckboxModule, MatButtonModule, MatIcon],
  templateUrl: './partner-card.component.html',
  styleUrl: './partner-card.component.scss'
})

/**
 * Pojedyńcza karta partnera
 */
export class PartnerCardComponent {
  /**
   * Motyw strony
   */
  readonly theme = inject(ThemeService);

  /**
   * Serwis partnerów
   */
  readonly partenrsService = inject(PartnersService)

  /**
   * Dialog by ktoś nie zrobił czegoś głupiego
   */
  readonly dialog = inject(MatDialog);

  /**
   * Partner do pokazania
   */
  @Input() partner!: Partner;

  /**
   * Otwieranie formularza z edycją partnera
   */
  openEdit(){
    this.dialog.open(PartnerFormComponent, {data: this.partner}).afterClosed().subscribe((result:EditPartnerFormResult) => {
      if(result)
        this.partenrsService.updatePartner(this.partner.id, result);
    });
  }

  /**
   * Usuwanie partnera
   */
  deletePartner(){
    this.dialog.open(DialogComponent, {data: {title: "Jesteś pewien?", message: "Czy jesteś pewien że chcesz usunąć partnera?"}}).afterClosed().subscribe((result:boolean) => {
      if(result)
        this.partenrsService.deletePartner(this.partner.id, this.partner.logo);
    });
  }
}
