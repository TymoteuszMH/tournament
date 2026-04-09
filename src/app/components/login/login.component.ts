import { Component, inject } from '@angular/core';
import { UserService } from '../../services/user.service';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
    selector: 'app-login',
    imports: [FormsModule, MatFormFieldModule, MatInputModule, ReactiveFormsModule, MatButtonModule],
    templateUrl: './login.component.html',
    styleUrl: './login.component.scss'
})

/**
 * Komponent Logowania
 */
export class LoginComponent {
  /**
   * Serwis do logowania
   */
  userService = inject(UserService);

  /**
   * Form Builder
   */
  formBuilder = inject(FormBuilder);
  
  /**
   * Formularz logowania
   */
  loginForm = this.formBuilder.group({
    login: ['', Validators.required],
    passwd: ['', Validators.required],
  });

  /**
   * Logowanie
   */
  login(){
    this.userService.signIn(this.loginForm.controls.login.value!, this.loginForm.controls.passwd.value!)
  }
}
