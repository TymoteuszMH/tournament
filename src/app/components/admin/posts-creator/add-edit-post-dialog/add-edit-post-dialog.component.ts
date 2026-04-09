import { Component, inject } from '@angular/core';
import { ThemeService } from '../../../../services/theme.service';
import { MatDialogRef, MatDialogContent, MatDialogActions, MAT_DIALOG_DATA, MatDialogClose, MatDialogTitle } from '@angular/material/dialog';
import { MatInputModule } from "@angular/material/input";
import { MatButtonModule } from '@angular/material/button';
import { Editor, Toolbar, Validators, NgxEditorMenuComponent, NgxEditorComponent } from 'ngx-editor';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Post } from '../../../../interfaces/Posts';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';

@Component({
  selector: 'app-add-edit-post-dialog',
  imports: [ReactiveFormsModule, MatButtonModule, MatDialogActions, MatDialogTitle, MatDialogContent, MatFormFieldModule, MatInputModule, MatDialogClose, MatExpansionModule, NgxEditorComponent, NgxEditorMenuComponent, MatSlideToggleModule],
  templateUrl: './add-edit-post-dialog.component.html',
  styleUrl: './add-edit-post-dialog.component.scss'
})

/**
 * Formularz dodawania / edycji postu
 */
export class AddEditPostDialogComponent {
  readonly data ?= inject<Post>(MAT_DIALOG_DATA);

  /**
   * Form Builder
   */
  private _formBuilder = inject(FormBuilder);

  /**
   * Odniesienie do samej siebie
   */
  readonly dialogRef = inject(MatDialogRef<AddEditPostDialogComponent>);

  /**
   * Motyw strony
   */
  readonly theme = inject(ThemeService);

  /**
   * Pasek narzędzi do edytora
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
   * Ddytor
   */
  editor: Editor = new Editor();

  /**
   * Formularz postu
   */
  postForm = this._formBuilder.group({
    title: ["", Validators.required],
    content: ["", Validators.required],
    visible: [false]
  })

  constructor(){
    if(this.data)
      this.postForm.patchValue({
        ...this.data
      })
  }

  /**
   * Zapisywanie i zwracanie zmian
   */
  submit(){
    if(this.postForm.valid){
      const formData = this.postForm.value;
      let partner:Post = {
        title: `${formData.title}`,
        content: `${formData.content}`,
        createdAt: new Date().toLocaleString("pl"),
        visible: formData.visible ?? false
      }
      this.dialogRef.close(partner);
    }
  }
}
