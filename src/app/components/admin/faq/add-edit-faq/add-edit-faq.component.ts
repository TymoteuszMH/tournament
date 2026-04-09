import { Component, inject } from '@angular/core';
import { Faq } from '../../../../interfaces/Faq';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogContent, MatDialogActions, MatDialogTitle, MatDialogClose } from '@angular/material/dialog';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ThemeService } from '../../../../services/theme.service';
import { Editor, Toolbar, Validators, NgxEditorMenuComponent, NgxEditorComponent } from 'ngx-editor';
import { MatInputModule, MatLabel } from "@angular/material/input";
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatSlideToggle } from "@angular/material/slide-toggle";

@Component({
  selector: 'app-add-edit-faq',
  imports: [ReactiveFormsModule, MatButtonModule, MatLabel, MatDialogActions, MatDialogTitle, MatDialogContent, MatFormFieldModule, MatInputModule, MatDialogClose, MatExpansionModule, NgxEditorComponent, NgxEditorMenuComponent, MatSlideToggle],
  templateUrl: './add-edit-faq.component.html',
  styleUrl: './add-edit-faq.component.scss'
})

/**
 * Formularz dodawania/edycji FAQ
 */
export class AddEditFaqComponent {
readonly data ?= inject<Faq>(MAT_DIALOG_DATA);

  /**
   * Form Builder
   */
  private _formBuilder = inject(FormBuilder);

  /**
   * Odniesienie do samej siebie
   */
  readonly dialogRef = inject(MatDialogRef<AddEditFaqComponent>);

  /**
   * Motyw strony
   */
  readonly theme = inject(ThemeService);

  /**
   * Toolbar do edytora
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
   * Edytor (ngx-editor)
   */
  editor: Editor = new Editor();

  /**
   * Formularz
   */
  faqForm = this._formBuilder.group({
    question: ["", Validators.required],
    anwser: ["", Validators.required],
    visible: [true]
  })

  constructor(){
    if(this.data)
      this.faqForm.patchValue({
        ...this.data
      })
  }

  /**
   * Akceptacja formularza, zapisanie danych
   */
  submit(){
    if(this.faqForm.valid){
      const formData = this.faqForm.value;
      let faq:Faq = {
        question: `${formData.question}`,
        anwser: `${formData.anwser}`,
        visible: !!formData.visible
      }
      this.dialogRef.close(faq);
    }
  }
}
