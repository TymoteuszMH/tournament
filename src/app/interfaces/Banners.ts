export interface BannersState{
    loading: boolean;
    CS2: Banners;
    LoL: Banners;
}

export interface Banners{
    light: string[];
    dark: string[];
}
