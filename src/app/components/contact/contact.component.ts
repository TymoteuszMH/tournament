import { Component, inject } from '@angular/core';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import { FormBuilder, FormGroupDirective, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { EmailService } from '../../services/email.service';

@Component({
    selector: 'app-contact',
    imports: [MatFormFieldModule, MatInputModule, ReactiveFormsModule, MatButtonModule],
    templateUrl: './contact.component.html',
    styleUrl: './contact.component.scss'
})
/**
 * Formularz kontaktowy
 */
export class ContactComponent {
  readonly service = inject(EmailService)
  readonly formBuilder = inject(FormBuilder)

  /**
   * Formularz kontaktowy
   */
  form = this.formBuilder.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    message: ['', Validators.required],
  })

  /**
   * Wysyłanie wiadomości
   */
  send(formDirective: FormGroupDirective){
    if(this.form.valid){
      const formData = this.form.value
      this.service.send({
        from_name: formData.name ?? "",
        from_email: formData.email ?? "",
        message: formData.message ?? "",
      }).then((res) => {
        if(res){
          formDirective.resetForm();
          this.form.reset(undefined, {emitEvent: false})
        }
      });
    }
  }
}
