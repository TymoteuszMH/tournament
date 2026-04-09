import { Component, computed, inject, Signal, ViewChild } from '@angular/core';
import { FaqStore } from '../../../store/faq.store';
import { MatIconModule } from "@angular/material/icon";
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { Faq } from '../../../interfaces/Faq';
import { AddEditFaqComponent } from './add-edit-faq/add-edit-faq.component';
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { MatFormField, MatInputModule, MatLabel } from "@angular/material/input";
import { DialogComponent } from '../../dialog/dialog.component';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FaqService } from '../../../services/faq.service';
import { SpinnerComponent } from "../../elements/spinner.component";
import { MatMenuModule } from "@angular/material/menu";

@Component({
  selector: 'app-faq',
  imports: [MatFormFieldModule, MatInputModule, MatTableModule, MatSortModule, MatPaginatorModule, MatButtonModule, MatTableModule, MatInputModule, MatFormFieldModule, MatPaginatorModule, MatSortModule, MatIconModule, MatProgressSpinnerModule, MatCardModule, MatCheckboxModule, FormsModule, MatFormField, MatLabel, SpinnerComponent, MatMenuModule],
  templateUrl: './faq.component.html',
  styleUrl: './faq.component.scss'
})

/**
 * Panel pytań i odpowiedzi
 */
export class FaqComponent {
  /**
   * Dane i serwis faq
   */
  readonly faqStore = inject(FaqStore);
  readonly faqService = inject(FaqService);

  /**
   * Dialog, by ktoś przypadkiem czegoś nie zrobił
   */
  readonly dialog = inject(MatDialog);

  /**
   * Dane kolumny i tabeli
   */
  displayedColumns: string[] = ['index', 'question', 'visible', 'actions'];
  dataSource: Signal<MatTableDataSource<Faq>> = computed(()=>{
    const source = new MatTableDataSource(this.faqStore.faqs());
    source.sort = this.sort;
    return source
  });

  /**
   * Sortowanie tabeli
   */
  @ViewChild(MatSort, { static: false })
  sort!: MatSort;

  /**
   * Otwieranie formularza dodawania/edycji pytania
   * @param {Faq|undefined} data opcjonalne dane do edycji, bez tych danych wyświetlany jest formularz dodawania
   */
  openForm(data?: Faq){
    this.dialog.open(AddEditFaqComponent, {data: data}).afterClosed().subscribe((result:Faq) => {
      if(result){
        if(!data?.id)
          this.faqService.addFaq(result);
        else
          this.faqService.editFaq(data.id, result);
      }
    });
  }

  /**
   * Formularz usuwania pytania
   * @param {string} id id pytania do usunięcia
   */
  openDelete(id: string){
    this.dialog.open(DialogComponent, {data: {title: "Jesteś pewien?", message: "Nie będzie można tego przywrócić"}}).afterClosed().subscribe((res: boolean)=>{
      if(res)
        this.faqService.deleteFaq(id)
    })
  }

  /**
   * Filtrowanie
   * @param {Event} event zmiana wartości w polu wyszukiwania
   */
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource().filter = filterValue.trim().toLowerCase();
  }
}
