import { Component, inject} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { PartnersStore } from '../../../store/partners.store';
import { MatDialog } from '@angular/material/dialog';
import { PartnerFormComponent } from './partner-form/partner-form.component';
import { AddPartnerFormResult } from '../../../interfaces/Partner';
import { ThemeService } from '../../../services/theme.service';
import {FormsModule} from '@angular/forms';
import {MatCardModule} from '@angular/material/card';
import {MatCheckboxModule} from '@angular/material/checkbox';
import { PartnersService } from '../../../services/partners.service';
import { SpinnerComponent } from "../../elements/spinner.component";
import { PartnerCardComponent } from "./partner-card/partner-card.component";
import {CdkDragDrop, CdkDropList} from '@angular/cdk/drag-drop';

@Component({
    selector: 'app-partners',
    imports: [ CdkDropList, MatButtonModule, MatIconModule, MatProgressSpinnerModule, MatCardModule, MatCheckboxModule, FormsModule, SpinnerComponent, PartnerCardComponent],
    templateUrl: './partners.component.html',
    styleUrl: './partners.component.scss'
})

/**
 * Lista Partnerów
 */
export class PartnersComponent {
  /**
   * Dane partnerów
   */
  readonly partenrsStore = inject(PartnersStore)

  /**
   * Serwis partnerów
   */
  readonly partenrsService = inject(PartnersService)

  /**
   * Dialog by ktoś nie zrobił czegoś głupiego
   */
  readonly dialog = inject(MatDialog);

  /**
   * Motyw strony
   */
  theme = inject(ThemeService)

  /**
   * Otwieranie formularza by dodać nowego sponosra
   */
  openForm(){
    this.dialog.open(PartnerFormComponent, {disableClose: true}).afterClosed().subscribe((result: AddPartnerFormResult) => {
      if(result)
        this.partenrsService.addPartner(result);
    });
  }

  drop(event: CdkDragDrop<string[]>){
    this.partenrsService.changeOrder(event.previousIndex, event.currentIndex)
  }
}
