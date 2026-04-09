import { Injectable, inject } from '@angular/core';
import { ConfigStore } from '../store/config.store';
import { IFirebaseConfig } from '../interfaces/Config';
import { doc, DocumentSnapshot, Firestore, getDoc, updateDoc } from '@angular/fire/firestore';
import { SnackBarService } from './snack-bar.service';

@Injectable({
  providedIn: 'root'
})

/**
 * Serwis ustawień strony
 */
export class ConfigService {
  /**
   * Zapisana konfiguracja
   */
  readonly config = inject(ConfigStore);

  /**
   * Firestore
   */
  readonly firestore = inject(Firestore);

  /**
   * Snack Bar
   */
  private snackBar = inject(SnackBarService);

  private configData?: IFirebaseConfig;

  /**
   * Pobieranie ustawień z bazy danych
   * @returns {Promise<IFirebaseConfig>} obecna konfiguracja
   */
  async getConfig(): Promise<IFirebaseConfig> {
    if(!this.configData)
      this.configData = (await getDoc(doc(this.firestore, 'config', 'config'))).data() as IFirebaseConfig

    return this.configData;
  }

  /**
   * Zmiana obecnych ustawień
   * @param {IFirebaseConfig} newConfig zmienione ustawienia
   */
  saveConfig(newConfig: IFirebaseConfig){
    updateDoc(doc(this.firestore, 'config', 'config'), newConfig)
    .then(() => {
      this.snackBar.show('Zapisano zmiany.')
      this.config.setConfig(newConfig);
    })
    .catch((e)=>{
      console.error(e)
      this.snackBar.show('Nie udało się zapisać zmian.', 'error')
    });
  }

  /**
   * Przeładowanie ustawień
   */
  reloadConfig(){
    getDoc(doc(this.firestore, 'config', 'config')).then((val: DocumentSnapshot)=>{
      if(val.exists()){
          let data = val.data()
          this.config.setConfig(data as IFirebaseConfig);
      }
    })
  }
}
