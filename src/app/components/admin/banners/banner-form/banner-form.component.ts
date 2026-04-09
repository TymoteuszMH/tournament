import { Component, computed, inject, Signal, signal, WritableSignal } from '@angular/core';
import { MatDialogActions, MatDialogClose, MatDialogContent, MatDialogRef, MatDialogTitle } from "@angular/material/dialog";
import { getDownloadURL, getStorage, ref, uploadBytes } from '@firebase/storage';
import { ThemeService } from '../../../../services/theme.service';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatTabsModule } from '@angular/material/tabs';
import { MatRadioGroup, MatRadioButton, MatRadioModule } from "@angular/material/radio";

@Component({
  selector: 'app-baner-form',
  imports: [ReactiveFormsModule, MatButtonModule, MatDialogActions, MatDialogClose, MatDialogTitle, MatDialogContent, MatFormFieldModule, MatInputModule, MatSlideToggleModule, MatTabsModule, MatIconModule, MatGridListModule, MatProgressSpinnerModule, MatExpansionModule, MatRadioGroup, MatRadioButton, MatRadioModule, FormsModule],
  templateUrl: './banner-form.component.html',
  styleUrl: './banner-form.component.scss'
})
export class BannerFormComponent {
  /**
   * Motyw strony
   */
  readonly theme = inject(ThemeService);

  /**
   * Odniesienie do samej siebie
   */
  readonly dialogRef = inject(MatDialogRef<BannerFormComponent>);

  /**
   * Formu Builder
   */
  private formBuilder = inject(FormBuilder);

  /**
   * Wczytywanie baneru
   */
  loading:WritableSignal<boolean> = signal(false)

  /**
   * Plik do zapisania
   */
  file:WritableSignal<File|null> = signal(null);

  /**
   * Preview pliku (jako blob)
   */
  filePreview:Signal<string> = computed(() => {
    const file = this.file();
    if(!file)
      return "";
    return URL.createObjectURL(file);
  });

  /**
   * Formularz
   */
  banerForm = this.formBuilder.group({
    theme: ['', Validators.required],
  })

  /**
   * Wybieranie pliku z logo
   * @param event - event wybierania
   */
  onFileSelected(event: any) {
    this.loading.set(true)
    const file:File = event.target.files[0];
    if (file)
      this.file.set(file)

    this.loading.set(false)
  }

  /**
   * Zapisywanie baneru
   */
  async submit(){
    if(this.banerForm.valid && this.file()){
      const formData = this.banerForm.value;

      this.dialogRef.close({
        file: this.file(),
        theme: formData.theme
      });
    }
  }
}
