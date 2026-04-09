import { SeoData } from "../interfaces/Seo";

export const getFaqsSeo = (): SeoData => {
 return {
   title: 'FAQ - Turnieje e-sportowe UWM',
   description: 'Pytania i odpowiedzi związane z turnieje e-sportowym dla studentów UWM, organizowany przez RWSS WMII.',
   type: 'website',
   url: "https://turniej.web.app/pytania/",
 };
};
