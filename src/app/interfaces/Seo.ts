export type SeoData = {
  title: string;
  description: string;
  url: string;
  type?: string
};

export interface SeoImage{
  url: string;
  width: number;
  height: number;
  format: 'jpg' | 'png' | 'webp';
  fit: 'clip' | 'crop' | 'fill' | 'facearea' | 'fit' | 'scale';
  alt: string;
}
