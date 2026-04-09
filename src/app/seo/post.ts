import { SeoData } from "../interfaces/Seo";

export const getPostPageSeo = (title: string, content: string, id?: string): SeoData => {
 return {
   title: `${title} - Turnieje e-sportowe UWM`,
   description: content,
   type: 'article',
   url: `https://turniej.web.app/post/${id || ""}/`,
 };
};
