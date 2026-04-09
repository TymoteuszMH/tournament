import { inject, makeStateKey } from '@angular/core';
import { ConfigService } from './services/config.service';
import { ConfigStore } from './store/config.store';
import { ThemeService } from './services/theme.service';

export const CONFIG_STATE_KEY = makeStateKey<any>('app-config');
export const THEME_STATE_KEY = makeStateKey<any>('app-theme');

/**
 * Ładowanie konfiguracji strony i motywu
 * @returns
 */
export function initConfig() {
  return async () => {
    try{
      inject(ThemeService).loadTheme();
      const service = inject(ConfigService);
      const store = inject(ConfigStore);

      if(store.configReady())
        return true;

      const config = await service.getConfig();
      store.setConfig(config);

      return true;
    }catch(e){
      console.error(e);
      return false;
    }
  };
}
