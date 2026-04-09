import { inject, Injectable } from '@angular/core';
import emailjs from '@emailjs/browser';
import { SnackBarService } from './snack-bar.service';

@Injectable({
  providedIn: 'root'
})

/**
 * Serwis do wysyłania e-mailów
 */
export class EmailService {
  /**
   * Snackbar do informacji
   */
  private snackBar = inject(SnackBarService);

  constructor() { }

  /**
   * Wysyłanie wiadomości przez emailjs
   */
  send(email: {from_name: string, from_email: string, message: string}){
    return emailjs.send("service_iqv53fk", "template_3bn0mth", email, {publicKey: '88WBMQi8kF98nA88P'})
      .then(()=>{
        this.snackBar.show('Email został wysłany.')
        return true;
      }).catch((e) => {
        console.error(e)
        this.snackBar.show('Nie udało się wysłać emaila.', "error")
        return false
      });
  }
}
