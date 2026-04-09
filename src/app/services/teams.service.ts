import { inject, Injectable } from '@angular/core';
import { Team } from '../interfaces/Tournament';
import { arrayUnion, collection, doc, Firestore, getDoc, getDocs, query, updateDoc } from '@angular/fire/firestore';
import { SnackBarService } from './snack-bar.service';
import { Functions, httpsCallable } from '@angular/fire/functions';

@Injectable({
  providedIn: 'root'
})

/**
 * Serwis drużyn
 */
export class TeamsService {
  /**
   * Firestore
   */
  readonly firestore = inject(Firestore);

  /**
   * Firestore functions
   */
  private readonly functions = inject(Functions);

  /**
   * Snackbar do komunikatów
   */
  private snackBar = inject(SnackBarService);

  constructor() { }

  async getTeamsNames(tournament: string): Promise<string[]>{
    if(!tournament)
      return [];

    return await getDoc(doc(this.firestore, 'teams', tournament))
      .then((val)=>{
        if(!val.exists())
          throw new Error('Torunament does not exist');
        return val.data()['teams'].map((t: Team) => t.teamName as string)
      })
      .catch((e)=>{
        this.snackBar.show('Nie udało się pobrać nazw.', "error")
        throw e;
      })
  }

  /**
   * Dodawanie nowej drużyny
   * @param currentTournament obecny turniej
   * @param team dane drużyny
   * @returns {boolean} status dodawania
   */
  async addTeam(currentTournament: string, team: Team, limit: number){
    const teamsLength = await this.getNumberOfTeams(currentTournament);

    if(teamsLength >= limit){
      this.snackBar.show('Za późno! Wszystkie miejsca zostały wypełnione', "error");
      return;
    }

    return await updateDoc(doc(this.firestore, 'teams', currentTournament),
    { teams: arrayUnion(team) })
    .then(()=>{
      this.snackBar.show('Formularz został wysłany');
    }).catch((e)=>{
      console.error(e)
      this.snackBar.show('Spróbuj ponownie później', "error");
      throw e;
    });
  }

  async getNumberOfTeams(currentTournament: string): Promise<number>{
    const getArrayLengthFn = httpsCallable<{ docId: string }, {length: number; exists: boolean;}>(this.functions, 'teamsLength');
    try {
      const result = await getArrayLengthFn({docId: currentTournament})
      return result.data.length;
    } catch (error) {
      console.error('Błąd podczas pobierania długości:', error);
      throw error;
    }
  }
}
