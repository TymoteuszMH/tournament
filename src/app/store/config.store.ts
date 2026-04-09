import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { ConfigState, IFirebaseConfig } from '../interfaces/Config';

const configInitial: ConfigState = {isTurnament: false, tournamentType: null, currentTournament: "", teamsLimit: 0, registerBegin: '', registerEnd: '', tournamentBegin: "", tournamentEnd: "", discordLink: '', pattern: '', configReady: false}

export const ConfigStore = signalStore(
    { providedIn: 'root' },
    withState(configInitial),

    withMethods((config: any)=>({
      setConfig(data: IFirebaseConfig) {
        patchState(config, {
          ...data,
          pattern: data.tournamentType === 'CS2'
            ? ''
            : '^.*#[A-Za-z0-9]{3,5}$',
          configReady: true
        });
      },
    }))
);
