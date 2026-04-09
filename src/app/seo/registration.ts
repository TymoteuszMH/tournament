import { SeoData } from "../interfaces/Seo";

export const getRegistrationPageSeo = (): SeoData => {
 return {
   title: 'Zapisy - Turnieje e-sportowe UWM',
   description: 'Zapisy na obecną edycję turnieju e-sportowego dla studentów UWM, organizowany przez RWSS WMII.',
   type: 'website',
   url: "https://turniej.web.app/zapisy/",
 };
};
