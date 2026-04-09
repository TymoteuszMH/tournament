import { inject, Injectable } from '@angular/core';
import { FaqStore } from '../store/faq.store';
import { addDoc, collection, deleteDoc, doc, Firestore, getDocs, query, updateDoc, where } from '@angular/fire/firestore';
import { Faq } from '../interfaces/Faq';
import { SnackBarService } from './snack-bar.service';

@Injectable({
  providedIn: 'root'
})

/**
 * Serwis Najczęściej Zadawanch Pytań
 */
export class FaqService {
  /**
   * Zapisane pytania
   */
  readonly faqsStore = inject(FaqStore);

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
   * Pobieranie wszystkich pytań
   */
  async getAllFaq(){
    await getDocs(query(collection(this.firestore, "faqs"))).then((docs) => {
      this.faqsStore.setData({
        faqs: docs.docs.map((doc) => ({id: doc.id, ...doc.data()} as Faq))
      })
    }).catch((e) => {
      console.error(e)
      this.snackBar.show('Nie udało się pobrać FAQ.', "error")
      throw e;
    })
    .finally(()=>{
      this.faqsStore.setData({
        loading: false,
      })
    })
  }

  /**
   * Pobieranie widocznych pytań
   * @returns {Promise<Faq[]>} lista widocznych pytań
   */
  getStaticVisibleFaq(): Promise<Faq[]>{
    return getDocs(query(collection(this.firestore, "faqs"), where("visible", "==", true))).then((docs) => {
      return docs.docs.map((doc) => (doc.data() as Faq))
    })
  }

  /**
   * Dodawanie nowego FAQ
   * @param {Faq} newFaq dane do dodania
   */
  addFaq(newFaq: Faq){
    this.faqsStore.setData({
      loading: true,
    })

    addDoc(collection(this.firestore, "faqs"), newFaq).then((newDoc)=>{
      this.faqsStore.setData({
        faqs: [...this.faqsStore.faqs(), {...newFaq, id: newDoc.id}]
      })
      this.snackBar.show('Pytanie dodane.')
    }).catch((e) => {
      console.error(e)
      this.snackBar.show('Nie udało się pobrać FAQ.', "error")
      throw e;
    }).finally(()=>{
      this.faqsStore.setData({
        loading: false,
      })
    })
  }

  /**
   * Edycja FAQ
   * @param {string} id unikalne id pytania do edycji
   * @param {Faq} faq zedytowane dane
   */
  editFaq(id: string, faq: Faq){
    this.faqsStore.setData({
      loading: true,
    })

    updateDoc(doc(this.firestore, "faqs", id), {...faq}).then(()=>{
      this.faqsStore.setData({
        faqs: this.faqsStore.faqs().map((f) => f.id !== id ? f : {...faq, id})
      })
      this.snackBar.show('Pytanie zedytowane.')
    }).catch((e) => {
      console.error(e)
      this.snackBar.show('Nie udało się zedytować FAQ.', "error")
      throw e;
    }).finally(()=>{
      this.faqsStore.setData({
        loading: false,
      })
    })
  }

  /**
   * Usuwanie FAQ
   * @param id id FAQ do usunięcia
   */
  deleteFaq(id: string){
    this.faqsStore.setData({
      loading: true,
    })

    deleteDoc(doc(this.firestore, 'faqs', id)).then(()=>{
      this.faqsStore.setData({
        faqs: this.faqsStore.faqs().filter((f) => f.id !== id)
      })
      this.snackBar.show('Pytanie usunięte.')
    }).catch((e) => {
      console.error(e)
      this.snackBar.show('Nie udało się usunąć FAQ.', "error")
      throw e;
    }).finally(()=>{
      this.faqsStore.setData({
        loading: false,
      })
    })
  }
}
