import { SeoData, SeoImage } from "../interfaces/Seo";

export const getHomePageSeo = (): SeoData => {
 return {
   title: 'Strona Główna - Turnieje e-sportowe UWM',
   description: 'Turnieje e-sportowe dla studentów UWM, organizowany przez RWSS WMII. Zapisz się, lub dowiedz się o najbliższych meczach!',
   type: 'website',
   url: "https://turniej.web.app/",
 };
};
