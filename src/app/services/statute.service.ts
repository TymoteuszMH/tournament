import { inject, Injectable } from '@angular/core';
import { collection, CollectionReference, doc, Firestore, getDoc, getDocs, updateDoc } from '@angular/fire/firestore';
import { TournamentType } from '../interfaces/Config';
import { Statute } from "../interfaces/Statute";
import { SnackBarService } from './snack-bar.service';

@Injectable({
  providedIn: 'root'
})

/**
 * Serwis Regulamina
 */
export class StatuteService {
  /**
   * Firestore
   */
  readonly firestore = inject(Firestore);

  /**
   * Snack Bar
   */
  private snackBar = inject(SnackBarService);

  constructor() { }

  /**
   * Pobieranie regulaminu
   * @param {TournamentType} type obecny typ turnieju
   * @returns {string} Regulamin w czystym stringu
   */
  async getStatute(type: TournamentType): Promise<string>{
    return (await getDoc(doc(this.firestore, 'statutes', type))).data()?.['content'];
  }

  /**
   * Pobieranie wszystkich regulaminów
   * @returns {string[]} lista regulaminów
   */
  async getStatutes(){
    const data =  (await (getDocs<Statute, Statute>(collection(this.firestore, 'statutes') as CollectionReference<Statute, Statute>))).docs;
    const statutes: any = {};
    data.forEach((val) => {
      statutes[val.id] = val.data().content;
    })
    return statutes
  }

  /**
   * Zapisywanie zmian w regulaminie
   * @param type typ regulaminu
   * @param newContent zmiany
   */
  saveConfig(type: TournamentType, newContent: string){
    updateDoc(doc(this.firestore, 'statutes', type), {content: newContent})
    .then(() => {
      this.snackBar.show('Zapisano zmiany')
    })
    .catch((e)=>{
      console.error(e)
      this.snackBar.show('Nie udało się zapisać zmian', "error")
    });
  }
}
