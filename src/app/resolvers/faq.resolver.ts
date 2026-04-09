import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { FaqService } from '../services/faq.service';
import { Faq } from '../interfaces/Faq';

/**
 * Resolver faq dla użytkownika, pobiera widoczne pytania i odpowiedzi
 * @returns {Faq[]} lista pytań i odpowiedzi
 */
export const faqResolver: ResolveFn<Faq[]> = async (route, state) => {
  return await inject(FaqService).getStaticVisibleFaq();
};

/**
 * Resolver faq dla admina, pobiera wszystkie faq
 * @returns {boolean} stan czy się udało
 */
export const adminFAQResolver: ResolveFn<boolean> = async (route, state) => {
  return await inject(FaqService).getAllFaq().then(()=>true).catch(()=>false);
};
