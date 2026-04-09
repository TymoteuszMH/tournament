import { inject, Injectable } from '@angular/core';
import { addDoc, collection, deleteDoc, doc, getDocs, orderBy, query, updateDoc, where } from 'firebase/firestore';
import { AddPartnerFormResult, EditPartnerFormResult, Partner } from '../interfaces/Partner';
import { Firestore } from '@angular/fire/firestore';
import { PartnersStore } from '../store/partners.store';
import { deleteObject, getDownloadURL, getStorage, ref, uploadBytes } from '@firebase/storage';
import { SnackBarService } from './snack-bar.service';
import { moveItemInArray } from '@angular/cdk/drag-drop';

@Injectable({
  providedIn: 'root'
})

/**
 * Serwis partnerów
 */
export class PartnersService {
  /**
   * Zapisani partnerzy
   */
  readonly store = inject(PartnersStore);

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
   * Pobieranie listy widocznych partnerów
   * @returns {Promise<Partner[]>} lista partnerów
   */
  async getVisiblePartners(){
    return await getDocs(query(collection(this.firestore, "partners"), where("show", "==", true), orderBy("order", "asc"))).then((docs) => {
      return docs.docs.map((doc) => (doc.data() as Partner))
    })
  }

  /**
   * Pobieranie i zapisanie wszystkich partnerów
   */
  async getAllPartners(){
    await getDocs(query(collection(this.firestore, "partners"), orderBy("order", "asc"))).then((docs) => {
      this.store.setData({
        partners: docs.docs.map((doc) => ({...doc.data(), id: doc.id} as Partner))
      })
    }).catch(()=>
      this.snackBar.show("Nie udało się dodać partnera.", "error")
    ).finally(()=>this.store.setData({loading: false}));
  }

  /**
   * Dodawanie nowego partnera
   * @param {AddPartnerFormResult} newPartner dane partnera
   */
  async addPartner(newPartner: AddPartnerFormResult){
    this.store.setData({loading: true});

    try{
      const partner: Omit<Partner, "id"> = {
        name: newPartner.name,
        photoSize: {
          width: newPartner.width,
          height: newPartner.height
        },
        logo: {
          light: "",
          dark: null
        },
        show: newPartner.show,
        order: this.store.partners().length
      }

      addDoc(collection(this.firestore, "partners"), partner)
        .then(async (val) => {
          const logo: {light: string, dark: string|null} = {
            light: "",
            dark: null
          }
          const defLogoStorageRef = ref(getStorage(), `partners/${val.id}/light`);
          const defaultLogoUrl = await uploadBytes(defLogoStorageRef, newPartner.defaultLogo).then(async () => await getDownloadURL(defLogoStorageRef))
          logo.light = defaultLogoUrl;


          if(newPartner.darkLogo){
            const darkLogoStorageRef = ref(getStorage(), `partners/${val.id}/dark`);
            const darkLogoUrl = await uploadBytes(darkLogoStorageRef, newPartner.darkLogo).then(async () => await getDownloadURL(darkLogoStorageRef))
            logo.dark = darkLogoUrl;
          }

          await updateDoc(val, {logo}).then(()=>{
            this.store.setData({
              partners: [...this.store.partners(), {...partner, logo, id: val.id}]
            })
            this.snackBar.show("Dodano partnera.")
          })
        })
    }catch(e){
      console.error(e)
      this.snackBar.show("Nie udało się dodać partnera.", "error")
    }finally{
      this.store.setData({loading: false})
    }
  }

  /**
   * Edycja partnera
   * @param {string} id id partnera
   * @param updatedPartner dane do edycji
   */
  async updatePartner(id: string, updatedPartner: EditPartnerFormResult){
    this.store.setData({loading: true});

    try{
      const oldPartner = this.store.partners().find((p) => p.id === id);

      if(!oldPartner)
        throw new Error("Partner not found!");

      const partner: Omit<Partner, "id"> = {
        name: updatedPartner.name,
        photoSize: {
          width: updatedPartner.width,
          height: updatedPartner.height
        },
        logo: oldPartner.logo,
        show: updatedPartner.show,
        order: oldPartner.order
      }

      if(updatedPartner.defaultLogo){
        deleteObject(ref(getStorage(), oldPartner.logo.light))
        const defLogoStorageRef = ref(getStorage(), `partners/${id}/light`);
        const defaultLogoUrl = await uploadBytes(defLogoStorageRef, updatedPartner.defaultLogo).then(async () => await getDownloadURL(defLogoStorageRef))
        partner.logo.light = defaultLogoUrl;
      }

      if(updatedPartner.darkLogo){
        if(oldPartner.logo?.dark)
          deleteObject(ref(getStorage(), oldPartner.logo.dark))

        if(updatedPartner.darkLogo){
          const darkLogoStorageRef = ref(getStorage(), `partners/${id}/dark`);
          const darkLogoUrl = await uploadBytes(darkLogoStorageRef, updatedPartner.darkLogo).then(async () => await getDownloadURL(darkLogoStorageRef))
          partner.logo.dark = darkLogoUrl;
        }
      }

      updateDoc(doc(this.firestore, "partners", id), {...partner})
        .then(() => {
          this.store.setData({
            partners: this.store.partners().map(p => p.id == id ? {...partner, id} : p)
          })
          this.snackBar.show("Zedytowano partnera.")
        })
    }catch(e){
      console.error(e)
      this.snackBar.show("Nie udało się zedytować partnera.", "error")
    }finally{
      this.store.setData({loading: false})
    }
  }

  /**
   * Zmiana kolejności partnera
   * @param previousIndex
   * @param currentIndex
   */
  async changeOrder(previousIndex: number, currentIndex: number){
    if(previousIndex == currentIndex)
      return;

    this.store.setData({loading: true});

    const partnerFirst = this.store.partners()[previousIndex]
    const partnerSecound = this.store.partners()[currentIndex]

    partnerFirst.order = currentIndex;
    partnerSecound.order = previousIndex;

    try{
      await updateDoc(doc(this.firestore, "partners", partnerFirst.id), {order: partnerFirst.order})
      await updateDoc(doc(this.firestore, "partners", partnerSecound.id), {order: partnerSecound.order})
      moveItemInArray(this.store.partners(), previousIndex, currentIndex);
      this.snackBar.show("Zmieniono kolejność partnera.")
    }catch(e){
      console.error(e)
      this.snackBar.show("Nie udało się zmienić kolejności partnera.", "error")
    }finally{
      this.store.setData({loading: false})
    }
  }

  /**
   * Usuwanie partnera
   * @param {string} id id partnera do usunięcia
   * @param {{light: string, dark: string | null}} logo url do jasnego i ciemnego motywu logo
   */
  deletePartner(id: string, logo: {light: string, dark: string | null}){
    this.store.setData({loading: true});

    deleteObject(ref(getStorage(), logo.light))

    if(logo.dark)
      deleteObject(ref(getStorage(), logo.dark))

    deleteDoc(doc(this.firestore, "partners", id))
      .then(() => {
        this.store.setData({
          partners: this.store.partners().filter(p => p.id !== id)
        })
        this.snackBar.show("Usunięto partnera.")
      }).catch(()=>
      this.snackBar.show("Nie udało się usunąć partnera.", "error")
      ).finally(()=>this.store.setData({loading: false}));
  }
}
