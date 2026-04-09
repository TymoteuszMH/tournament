import { inject, Injectable } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { SeoData, SeoImage } from '../interfaces/Seo';

@Injectable({
  providedIn: 'root'
})

/**
 * Serwis do dodawania danych SEO
 */
export class SeoService {
  /**
   * Serwis meta
   */
  private readonly _metaService = inject(Meta);

  /**
   * Ustawianie metadanych
   * @param {SeoData} seoData dane podstrony
   */
  setSeoData(seoData: SeoData): void {
    this._updateMetaTag('title', seoData.title);
    this._updateMetaTag('description', seoData.description);

    this._updateMetaTag('og:title', seoData.title);
    this._updateMetaTag('og:description', seoData.description);

    this._updateMetaTag('og:url', seoData.url);
    if(seoData.type)
      this._updateMetaTag('og:type', seoData.type);
  }

  /**
   * Tworzenie SEO dla obrazu (głównie baneru)
   * @param {SeoImage} image ograz do dodania do seo
   */
  setImageSeo(image: SeoImage){
    this._updateMetaTag(
     'og:image',
     `${image.url}?alt=${image.alt}`
    );
    this._updateMetaTag('og:image:width', '1200');
    this._updateMetaTag('og:image:height', '630');
    this._updateMetaTag('og:image:type', 'image/jpeg');
    this._updateMetaTag('og:image:alt', image.alt);
  }

  /**
   * Zmiana metatagu
   * @param {string} name nazwa metatagu
   * @param {string} content wartość metatagu, jeśli nie ma, usuwa metatag
   */
  private _updateMetaTag(name: string, content?: string) {
    if (!content) {
      this._metaService.removeTag(`property="${name}"`);
      return;
    }

    if (this._metaService.getTag(`property="${name}"`)) {
      this._metaService.updateTag({ property: name, content });
    } else {
      this._metaService.addTag({ property: name, content });
    }
  }
}

