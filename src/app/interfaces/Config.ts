export interface Config{
    isTurnament: boolean,
    tournamentType: TournamentType | null,
    currentTournament: string,
    teamsLimit: number,
    registerBegin: string,
    registerEnd: string,
    discordLink: string,
    tournamentBegin: string,
    tournamentEnd: string,
}

export interface StatuteState{
    CS2: string;
    LoL: string;
    loading: boolean;
}

export interface IFirebaseConfig extends Config{
    [x: string]: any;
}

export interface ConfigState extends Config{
    pattern: string,
    configReady: boolean,
}

export type TournamentType = "LoL"|"CS2"
