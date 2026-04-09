import { inject, Injectable, signal, WritableSignal } from '@angular/core';
import { Auth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from '@angular/fire/auth';
import { Router } from '@angular/router';
import { SnackBarService } from './snack-bar.service';

@Injectable({
  providedIn: 'root'
})
/**
 * Serwis z logowaniem do panelu admina
 */
export class UserService {
  /**
   * Router
   */
  router = inject(Router)
  /**
   * Autoryzacja admina
   */
  auth = inject(Auth)
  /**
   * Snackbar do wyświetlania komunikatów z Angular Material
   */
  snackBar = inject(SnackBarService);

  /**
   * Stan zalogowania admina
   */
  logged:WritableSignal<boolean> = signal(false);

  constructor() {
    onAuthStateChanged(this.auth, (user) => {
      if(user)
        this.logged.set(true);
    });
  }

  /**
   * Logowanie do panelu admina
   * @param email - email do konta admina
   * @param password - hasło do konta admina
   */
  signIn(email: string, password: string){
    signInWithEmailAndPassword(this.auth, email, password)
      .then(() => {
        this.logged.set(true);
        this.router.navigateByUrl("/admin/")
        this.snackBar.show('Zostałeś zalogowany', 'success');
      })
      .catch(() => {
        this.snackBar.show('Niepoprawny email lub hasło', "error");
      });
  }

  /**
   * Wylogowanie z konta admina
   */
  signOut(){
    signOut(this.auth).then(()=>{
      this.logged.set(false);
      this.snackBar.show('Zostałeś wylogowany');
      this.router.navigateByUrl("/login")
    })
  }
}
