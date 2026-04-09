import { ResolveFn } from '@angular/router';
import { inject } from '@angular/core';
import { BannersService } from '../services/banners.service';
import { ConfigStore } from '../store/config.store';
import { TournamentType } from '../interfaces/Config';

/**
 * Resolver baneru dla użytkownika, pobiera banery aktualnego turnieju
 * @returns {boolean} stan czy się udało
 */
export const bannerResolver: ResolveFn<boolean> = async (route, state) => {
  const config = inject(ConfigStore);
  if(config.tournamentType() !== null){
    await inject(BannersService).getBanners(config.tournamentType() as TournamentType);
    return true
  }
  return false;
};

/**
 * Resolver baneru dla admina, pobiera wszystkie banery
 * @returns {boolean} stan czy się udało
 */
export const adminBannerResolver: ResolveFn<boolean> = async (route, state) => {
  return await inject(BannersService).getAllBanners().then(()=>true).catch(()=>false);
};
