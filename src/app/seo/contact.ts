import { SeoData } from "../interfaces/Seo";

export const getContactPageSeo = (): SeoData => {
 return {
   title: 'Kontakt - Turnieje e-sportowe UWM',
   description: 'Kontakt do RWSS WMII, organizatora turnieju e-sportowego dla studentów UWM.',
   type: 'website',
   url: "https://turniej.web.app/kontakt/",
 };
};
