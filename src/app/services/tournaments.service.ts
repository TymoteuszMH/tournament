import { inject, Injectable } from '@angular/core';
import { collection, CollectionReference, deleteDoc, doc, Firestore, getDocs, orderBy, query, setDoc, updateDoc } from '@angular/fire/firestore';
import { TournamentsStore } from '../store/tournaments.store';
import { Tournament } from '../interfaces/Tournament';
import { SnackBarService } from './snack-bar.service';
import { Functions, httpsCallable } from '@angular/fire/functions';

@Injectable({
  providedIn: 'root'
})

/**
 * Serwis listy turniejów
 */
export class TournamentsService {
  /**
   * Firestore
   */
  readonly firestore = inject(Firestore);

  /**
   * Firestore functions
   */
  private readonly functions = inject(Functions);

  /**
   * Zapisane turnieje
   */
  readonly store = inject(TournamentsStore);

  /**
   * Snack Bar
   */
  private snackBar = inject(SnackBarService);

  constructor() { }

  /**
   * Pobieranie turniejów
   */
  async getTorunaments(){
    await getDocs<Tournament, Tournament>(query(collection(this.firestore, 'teams'), orderBy("createdAt", "desc")) as CollectionReference<Tournament, Tournament>)
      .then((val)=>{
        this.store.setData({tournaments: val.docs.map(doc => ({...doc.data()})) ?? []})
      }).catch((e)=>{
        this.snackBar.show('Nie udało się pobrać danych.', "error")
        console.error(e)
      }).finally(()=>this.store.setData({loading: false}))
  }

  async getTournamentExcel(title: string): Promise<{blob: Blob; filename: string}>{
    const getExcel = httpsCallable<{ docId: string }, {filename: string; content: string;}>(this.functions, 'tournamentExcel');
    try {
      const result = await getExcel({docId: title});
      const { content, filename } = result.data;

      const byteCharacters = atob(content);
      const byteNumbers = new Array(byteCharacters.length);

      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }

      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      });

      return {blob, filename};
    } catch (error) {
      this.snackBar.show('Błąd podczas pobierania excela.', "error")
      throw error;
    }
  }

  /**
   * Pobieranie nazw turniejów
   * @returns {Promise<string[]>} lista nazw
   */
  async getTorunamentsNames(): Promise<string[]>{
    return await getDocs<Tournament, Tournament>(query(collection(this.firestore, 'teams'), orderBy("createdAt", "desc")) as CollectionReference<Tournament, Tournament>)
      .then((val)=>val.docs.map((t) => t.id as string))
      .catch((e)=>{
        this.snackBar.show('Nie udało się pobrać nazw.', "error")
        throw e;
      })
  }

  /**
   * Dodawanie nowego turnieju
   * @param {string} title tytuł nowego turnieju
   */
  addTournament(title: string){
    this.store.setData({loading: true})
    const newTournament: Tournament = {title, teams: [], createdAt: new Date().toUTCString()}

    setDoc(doc(this.firestore, "teams", title), newTournament)
    .then(()=>{
        this.store.setData({tournaments: [newTournament, ...this.store.tournaments()]});
        this.snackBar.show('Turniej dodany.');
    }).catch(()=>
      this.snackBar.show('Nie udało dodać turnieju.', "error")
    ).finally(()=>this.store.setData({loading: false}))
  }

  /**
   * Zmiana danych drużyny
   * @param {string} title nazwa drużyny
   * @param {Tournament} tournament turniej
   */
  updateTeam(title: string, tournament: Tournament){
      updateDoc(doc(this.firestore, "teams", title), {...tournament}).then(() => {
        this.store.setData({tournaments: this.store.tournaments().map((p)=> p.title == title ? tournament : p)})
        this.snackBar.show('Zmieniono pole.')
      }).catch(()=>{
        this.snackBar.show('Nie udało się zmienić danych.', "error")
      });
  }

  /**
   * Usuwanie drużyny
   * @param {string} title nazwa turnieju
   * @param {string} teamName nazwa drużyny
   */
  deleteTeam(title: string, teamName: string){
    const tournament = this.store.tournaments().find((tournament) => tournament.title = title);
    if(tournament){
      tournament.teams = tournament.teams.filter((team) => team.teamName != teamName);
      updateDoc(doc(this.firestore, "teams", title), {...tournament}).then(() => {
        this.store.setData({tournaments: this.store.tournaments().map((p)=> p.title == title ? tournament : p)})
        this.snackBar.show('Usunięto drużynę.')
      }).catch(()=>{
        this.snackBar.show('Nie udało się zmienić danych.', "error")
      });
    }
  }

  /**
   * Usuwanie turnieju
   * @param {string} title nazwa turnieju
   */
  deleteTorunament(title: string){
    this.store.setData({loading: true})
    deleteDoc(doc(this.firestore, "teams", title)).then(()=>{
      this.store.setData({tournaments: this.store.tournaments().filter((tournament) => tournament.title !== title)})
      this.snackBar.show('Turniej usunięty.');
    }).catch(()=>
      this.snackBar.show('Nie udało dodać turnieju.', "error")
    ).finally(()=>this.store.setData({loading: false}))
  }

  /**
   * Resetowanie konfiguracji
   */
  resetCurrentConfig(){
    updateDoc(doc(this.firestore, 'config', 'config'), {currentTournament: ""});
  }
}
