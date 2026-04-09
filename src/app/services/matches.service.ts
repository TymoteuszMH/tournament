import { deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { inject, Injectable } from '@angular/core';
import { MatchesStore } from '../store/matches.store';
import { SnackBarService } from './snack-bar.service';
import { addDoc, collection, Firestore, onSnapshot, orderBy, query, where } from '@angular/fire/firestore';
import { Match } from '../interfaces/Match';

@Injectable({
  providedIn: 'root',
})
export class MatchesService {
  /**
   * Zapisane mecze
   */
  readonly store = inject(MatchesStore);

  /**
   * Firestore
   */
  readonly firestore = inject(Firestore);

  /**
   * Snack bar
   */
  private snackBar = inject(SnackBarService);

  constructor(){}

  /**
   * Zmienianie daty i godziny na pojedyńczy timestamp
   * @param {Date|string|null} date data meczu
   * @param {Date|string|null} time godzina meczu
   * @returns {number|null} połączony timestamp
   */
  private getFullTimestamp (date: Date|string|null, time: Date|string|null): number | null {
    if (!date) return null;

    const d = new Date(date);

    if (time) {
      const t = new Date(time);
      d.setHours(t.getHours(), t.getMinutes(), 0, 0)
    } else {
      d.setHours(0, 0, 0, 0);
    }
    return d.getTime();
  };

  /**
   * Sortowanie meczy po dacie, gdzie mecze bez teminu są na dole
   * @param {Match[]} matches lista meczy
   * @returns {Match[]} zsortowana lista meczy
   */
  sortByDate(matches: Match[]): Match[]{
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);
    const todayTimestamp = startOfToday.getTime();

    return matches.sort((a, b) => {
      const timeA = this.getFullTimestamp(a.date, a.time);
      const timeB = this.getFullTimestamp(b.date, b.time);

      if (timeA === null && timeB === null) return 0;
      if (timeA === null) return 1;
      if (timeB === null) return -1;

      const isPastA = timeA < todayTimestamp;
      const isPastB = timeB < todayTimestamp;

      if (!isPastA && isPastB) return -1;
      if (isPastA && !isPastB) return 1;

      return timeA - timeB;
    });
  }

  /**
   * Otwieranie połączenia z bazą, dla wszystkich meczy
   */
  async getAllMatches(){
    return onSnapshot(query(collection(this.firestore, "matches")),
      (querySnapshot) => {
        this.store.setData({loading: true});
        this.store.setData({
          matches: querySnapshot.docs.map((doc) => ({
            ...doc.data(),
            id: doc.id,
            date: doc.data()['date'] ? new Date(doc.data()['date'].toDate()) : null,
            time: doc.data()['date'] ? new Date(doc.data()['time'].toDate()) : null
          } as Match))
        })
        this.store.setData({loading: false})
      },
      () => this.snackBar.show('Nie udało się pobrać meczy.', "error")
    )
  }

  /**
   * Otwieranie połączenia z bazą, dla konkretnego turnieju, sortując od najbliższych
   */
  async getMatches(tournament: string){
    return onSnapshot(query(collection(this.firestore, "matches"), where('tournament', '==', tournament)),
      (querySnapshot) => {
        this.store.setData({loading: true});
        const currentMatches: Match[] = querySnapshot.docs.map((doc) => ({
          ...doc.data(),
          id: doc.id,
          date: doc.data()['date'] ? new Date(doc.data()['date'].toDate()) : null,
          time: doc.data()['date'] ? new Date(doc.data()['time'].toDate()) : null
        } as Match))

        this.store.setData({currentMatches: currentMatches, loading: false})
      },
      (e) => {
        console.log(e)
        this.snackBar.show('Nie udało się pobrać meczy.', "error")
      },
      () => this.store.setData({loading: false})
    )
  }

  /**
   * Dodawanie meczu
   * @param {Match} newMatch mecz do dodania
   */
  addMatch(newMatch: Match){
    addDoc(collection(this.firestore, "matches"), newMatch).then(() => {
      this.snackBar.show('Dodano mecz.')
    }).catch((e)=>{
      this.snackBar.show('Nie udało się dodać meczu.', "error")
      console.error(e)
    })
  }

  /**
   * Edycja meczu
   * @param {string} id id z bazy
   * @param {Match} match dane do zmiany
   */
  updateMatch(id: string, match: Match){
    updateDoc(doc(this.firestore, "matches", id), {...match}).then(() => {
      this.snackBar.show('Zaktualizowano mecz.')
    }).catch((e)=>{
      this.snackBar.show('Nie udało się dodać mecz.', "error")
      console.error(e)
    })
  }

  /**
   * Usuwanie meczu
   * @param {string} id id z bazy meczu do usunięcia
   */
  deleteMatch(id: string){
    deleteDoc(doc(this.firestore, "matches", id)).then(()=>{
      this.snackBar.show('Mecz został usunięty.')
    }).catch((e)=>{
      this.snackBar.show('Nie udało się usunąć mecz.', "error")
    });
  }
}
