import { SeoData } from "../interfaces/Seo";

export const getGaleryPageSeo = (): SeoData => {
 return {
   title: 'Galeria - Turnieje e-sportowe UWM',
   description: 'Zdjęcia z przednich edycji turniejów e-sportowego dla studentów UWM, organizowany przez RWSS WMII.',
   type: 'website',
   url: "https://turniej.web.app/galeria/",
 };
};
