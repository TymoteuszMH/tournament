import { inject, Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackBarErrorComponent } from '../components/snack-bar/error/error.component';
import { SnackBarSuccessComponent } from '../components/snack-bar/success/success.component';

@Injectable({
  providedIn: 'root'
})

/**
 * Serwis do ujednolicenia Snackbaru
 */
export class SnackBarService {
  /**
   * Snackbar z Angular Material
   */
  private _snackBar = inject(MatSnackBar);

  constructor() { }

  /**
   * Pokazywanie snackbara z odpowiednimi ustawieniami
   * @param {string} text tekst do pokazania w snackbarze
   * @param {"success"|"error"|"warning"} type - typ snackbaru
   */
  show(text: string, type: "success"|"error"|"warning" = "success"){
    switch(type){
      case "success":
        this._snackBar.openFromComponent(SnackBarSuccessComponent, {data: text, duration: 2500})
        break;

      case "error":
        this._snackBar.openFromComponent(SnackBarErrorComponent, {data: text, duration: 2500})
        break;
    }
  }
}
