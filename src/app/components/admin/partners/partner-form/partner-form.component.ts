import { Component, computed, inject, signal, WritableSignal } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogActions, MatDialogClose, MatDialogContent, MatDialogRef, MatDialogTitle } from '@angular/material/dialog';
import { Partner } from '../../../../interfaces/Partner';
import { MatButtonModule } from '@angular/material/button';
import { ThemeService } from '../../../../services/theme.service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatTabsModule } from '@angular/material/tabs';
import { MatIconModule } from '@angular/material/icon';
import {MatGridListModule} from '@angular/material/grid-list';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatExpansionModule } from '@angular/material/expansion';
import { SpinnerComponent } from "../../../elements/spinner.component";

@Component({
    selector: 'app-partner-form',
    imports: [ReactiveFormsModule, MatButtonModule, MatDialogActions, MatDialogClose, MatDialogTitle, MatDialogContent, MatFormFieldModule, MatInputModule, MatSlideToggleModule, MatTabsModule, MatIconModule, MatGridListModule, MatProgressSpinnerModule, MatExpansionModule, SpinnerComponent],
    templateUrl: './partner-form.component.html',
    styleUrl: './partner-form.component.scss'
})
/**
 * Formularz dodawania / edycji partnera
 */
export class PartnerFormComponent {

  /**
   * Motyw strony
   */
  readonly theme = inject(ThemeService);

  /**
   * Odniesienie do samej siebie
   */
  readonly dialogRef = inject(MatDialogRef<PartnerFormComponent>);

  /**
   * Opcjonalne dane (do edycji)
   */
  readonly data ?= inject<Partner>(MAT_DIALOG_DATA);

  /**
   * Formu Builder
   */
  private formBuilder = inject(FormBuilder);

  /**
   * Domyślne logo
   */
  logoDef: WritableSignal<File|undefined> = signal(undefined);

  /**
   * Podgląd domyślnego logo
   */
  logoDefView = computed(() => {
    const file = this.logoDef()

    if(!file)
      return this.data?.logo.light || "";

    return URL.createObjectURL(file);
  })

  /**
   * Logo dla motywu ciemnego
   */
  logoDark: WritableSignal<File|undefined> = signal(undefined);

  /**
   * Podgląd domyślnego logo
   */
  logoDarkView = computed(() => {
    const file = this.logoDark()

    if(!file)
      return this.data?.logo?.dark || "";

    return URL.createObjectURL(file);
  })

  /**
   * Stan ładowania logo
   */
  loadLogo:WritableSignal<boolean> = signal(false);

  /**
   * Formularz
   */
  partnerForm = this.formBuilder.group({
    name: ['', Validators.required],
    width: [0, Validators.required],
    height: [0, Validators.required],
    show: [false]
  })

  constructor() {
    if(this.data){
      this.partnerForm.patchValue({
        ...this.data,
        width: this.data.photoSize.width,
        height: this.data.photoSize.height,
      })
    }
  }

  /**
   * Wybieranie pliku z logo
   * @param event - event wybierania
   * @param dark - motyw ciemny (true) lub jasny (false)
   */
  onFileSelected(event: Event, dark: boolean) {
    event.preventDefault();
    event.stopPropagation();

    const target = event.target as HTMLInputElement

    if(!target || !target.files)
      return;

    const file:File = target.files[0];

    if (file) {
      this.loadLogo.set(true)
      if(dark)
        this.logoDark.set(file);
      else
        this.logoDef.set(file)
      this.loadLogo.set(false);
    }
  }

  /**
   * Zapisywanie partnera
   */
  submit(){
    if(!this.partnerForm.valid || (!this.data && !this.logoDef()))
      return;
    let formData = this.partnerForm.value;
    let partner = {
      name: formData.name ? formData.name : "",
      defaultLogo: this.logoDef(),
      darkLogo: this.logoDark(),
      width: formData.width ? formData.width : 0,
      height: formData.height ? formData.height : 0,
      show: formData.show ? formData.show : false,
    }
    this.dialogRef.close(partner);
  }
}
