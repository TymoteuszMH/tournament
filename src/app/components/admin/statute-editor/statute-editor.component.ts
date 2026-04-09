import { TournamentType } from './../../../interfaces/Config';
import { Component, computed, inject, Signal, signal, WritableSignal } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DialogComponent } from '../../dialog/dialog.component';
import { NgxEditorComponent, NgxEditorMenuComponent, Editor, Toolbar } from 'ngx-editor';
import { FormsModule } from "@angular/forms";
import { MatButtonModule } from '@angular/material/button';
import { MatTabGroup, MatTab } from "@angular/material/tabs";
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { StatuteService } from '../../../services/statute.service';

@Component({
  selector: 'app-statute-editor',
  imports: [NgxEditorMenuComponent, NgxEditorComponent, FormsModule, MatButtonModule, MatTabGroup, MatTab],
  templateUrl: './statute-editor.component.html',
  styleUrl: './statute-editor.component.scss'
})

/**
 * Zmiana regulaminu
 */
export class StatuteEditorComponent {
  readonly statuteService = inject(StatuteService);
  private route = inject(ActivatedRoute);
  private data = toSignal(this.route.data);
  statutes = computed<{[x in TournamentType]: string}>(() => this.data()?.['statutes']);

  /**
   * Dialog by zatrzymać kogoś od głupich decyzji
   */
  readonly dialog = inject(MatDialog);

  /**
   * Pasek narzędzi edytora
   */
  toolbar: Toolbar = [
    ['bold', 'italic', 'underline'],
    ['code', { link: { showOpenInNewTab: true } }],
    ['ordered_list', 'bullet_list'],
    [{ heading: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] }],
    ['align_left', 'align_center', 'align_right', 'align_justify'],
    ['horizontal_rule', 'format_clear'],
    ['undo', 'redo'],
  ];

  /**
   * CS2 editor
   */
  editorCS2: Editor = new Editor();

  /**
   * LoL editor
   */
  editorLoL: Editor = new Editor();

  /**
   * Dane regulaminu LoLa
   */
  htmlLoL: WritableSignal<string> = signal(this.statutes()['LoL']);

  /**
   * Dane regulaminu CS2
   */
  htmlCS2: WritableSignal<string> = signal(this.statutes()['CS2']);

  /**
   * Zatwierdzanie zmian i wysłanie ich do firebase
   */
  submit(type: TournamentType, data: string){
    this.dialog.open(DialogComponent, {data: {title: 'Jesteś pewien?', message: 'Czy na pewno chcesz zapisać?'}}).afterClosed().subscribe((result:any) => {
      if(result)
        this.statuteService.saveConfig(type, data);
    });
  }
}
