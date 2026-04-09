import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { PartnersService } from '../services/partners.service';
import { Partner } from '../interfaces/Partner';

/**
 * Resolver partnerów dla użytkownika, pobiera widocznych partnerów
 * @returns {Partner[]} lista partnerów
 */
export const partnersResolver: ResolveFn<Partner[]> = async (route, state) => {
  return await inject(PartnersService).getVisiblePartners();
};

/**
 * Resolver partnerów dla admina, pobiera wszystkich partnerów
 * @returns {boolean} stan czy się udało
 */
export const adminPartnersResolver: ResolveFn<boolean> = async (route, state) => {
  return await inject(PartnersService).getAllPartners().then(()=>true).catch(()=>false);
};
