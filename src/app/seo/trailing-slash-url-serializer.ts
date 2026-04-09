import { DefaultUrlSerializer, UrlTree } from '@angular/router';

export class TrailingSlashUrlSerializer extends DefaultUrlSerializer {
  override serialize(tree: UrlTree): string {
    const url = super.serialize(tree);
    if (url && url !== '/' && !url.endsWith('/')) {
      return url + '/';
    }
    return url;
  }
}
