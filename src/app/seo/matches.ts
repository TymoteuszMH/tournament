import { SeoData } from "../interfaces/Seo";

export const getMatchesPageSeo = (): SeoData => {
 return {
   title: 'Mecze - Turnieje e-sportowe UWM',
   description: 'Turnieje e-sportowe UWM. Zobacz tabelę drużyn i zobacz rozpiskę najbliższych meczy, na naszej stronie.',
   type: 'website',
   url: "https://turniej.web.app/mecze/",
 };
};
