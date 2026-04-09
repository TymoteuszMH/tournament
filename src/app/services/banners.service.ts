import { Injectable, inject } from '@angular/core';
import { BannersStore } from '../store/banners.store';
import { Banners } from '../interfaces/Banners';
import { Firestore } from '@angular/fire/firestore';
import { arrayUnion, doc, getDoc, updateDoc } from 'firebase/firestore';
import { deleteObject, getDownloadURL, getStorage, ref, uploadBytes } from "firebase/storage";
import { TournamentType } from '../interfaces/Config';
import { randomIntFromInterval } from './utils';
import { SnackBarService } from './snack-bar.service';

@Injectable({
  providedIn: 'root'
})

/**
 * Serwis banerów
 */
export class BannersService {
  /**
   * Dane banerów
   */
  readonly store = inject(BannersStore);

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
   * Pobieranie i zapisywanie wszystkich banerów
   */
  async getAllBanners(){
    const banners: {CS2: Banners, LoL: Banners} = {CS2: {light: [], dark: []}, LoL: {light: [], dark: []}}
    this.store.setData({loading: true});

    banners.CS2 = (await getDoc(doc(this.firestore, "banners", "CS2"))).data() as Banners;
    banners.LoL = (await getDoc(doc(this.firestore, "banners", "LoL"))).data() as Banners;

    this.store.setData({...banners, loading: false});
  }

  /**
   * Pobieranie i zapisywanie banerów dla obecnego turnieju
   */
  async getBanners(type: TournamentType){
    await getDoc(doc(this.firestore, 'banners', type)).then((val) => {
      if(val.exists())
        this.store.setData({[type]: val.data()});
    }).finally(()=>this.store.setData({loading: false}));
  }

  /**
   * Dodawanie baneru
   * @param {File} file plik obrazu do zapisania
   * @param {TournamentType} type typ turnieju
   * @param {"light"|"dark"} theme motyw baneru
   */
  async addBaner(file: File, type: TournamentType, theme: "light"|"dark"){
    this.store.setData({loading: true});

    const storageRef = ref(getStorage(), `banners/${type}/${theme}/${new Date().getTime().toString()}${randomIntFromInterval(0, 10)}`);

    try{
      const url = await uploadBytes(storageRef, file).then(async () => await getDownloadURL(storageRef))

      await updateDoc(doc(this.firestore, 'banners', type), {[theme]: arrayUnion(url)}).then(()=>{
        const data = this.store[type]();
        data[theme].push(url);
        this.store.setData({[type]: data});
      })
      this.snackBar.show('Dodano baner.')
    }catch(e){
      console.error(e)
      this.snackBar.show('Nie udało się dodać baneru.', 'error')
    }finally{
      this.store.setData({loading: false})
    }
  }

  /**
   * Usuwanie baneru
   * @param {string} url url pliku do usunięcia
   * @param {TournamentType} type typ turnieju
   */
  async deleteBaner(url: string, type: TournamentType){
    this.store.setData({loading: true});
    const newBanners = this.store[type]();

    newBanners.light = newBanners['light'].filter((banner) => banner !== url);
    newBanners.dark = newBanners['dark'].filter((banner) => banner !== url);

    try{
      await deleteObject(ref(getStorage(), url));
      await updateDoc(doc(this.firestore, 'banners', type), {...newBanners}).then(()=>{
        this.store.setData({[type]: newBanners});
      })
      this.snackBar.show('Usunięto baner.')
    }catch(e){
      console.error(e)
      this.snackBar.show('Nie udało się usunąć baneru.', 'error')
    }finally{
      this.store.setData({loading: false});
    }
  }
}
