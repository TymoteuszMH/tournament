import { ResolveFn } from '@angular/router';
import { SeoService } from '../services/seo.service';
import { inject } from '@angular/core';
import { getHomePageSeo } from '../seo/home';
import { getRegistrationPageSeo } from '../seo/registration';
import { getStatutePageSeo } from '../seo/statute';
import { getGaleryPageSeo } from '../seo/galery';
import { getFaqsSeo } from '../seo/faq';
import { getContactPageSeo } from '../seo/contact';
import { getMatchesPageSeo } from '../seo/matches';

/**
 * Resover dodawania SEO, dodaje dla konkretnych stron
 */
export const seoResolver: ResolveFn<void> = (route, state) => {
  const seoService = inject(SeoService);

  switch(route.routeConfig?.path){
    case "":
      seoService.setSeoData(getHomePageSeo());
      break;
    case "regulamin":
      seoService.setSeoData(getStatutePageSeo());
      break;
    case "zapisy":
      seoService.setSeoData(getRegistrationPageSeo());
      break;
    case "mecze":
      seoService.setSeoData(getMatchesPageSeo());
      break;
    case "galeria":
      seoService.setSeoData(getGaleryPageSeo());
      break;
    case "pytania":
      seoService.setSeoData(getFaqsSeo());
      break;
    case "kontakt":
      seoService.setSeoData(getContactPageSeo());
      break;
  }
};
