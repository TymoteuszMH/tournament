import { Component, computed, inject, PLATFORM_ID } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { ConfigStore } from './store/config.store';
import { RouteErrorsService } from './services/route-errors.service';
import { SpinnerComponent } from "./components/elements/spinner.component";
import { isPlatformBrowser } from '@angular/common';

@Component({
    selector: 'app-root',
    imports: [RouterOutlet, NavbarComponent, SpinnerComponent],
    templateUrl: './app.component.html',
    styleUrl: './app.component.scss'
})
export class AppComponent{
  readonly configStore = inject(ConfigStore)
  readonly errorService = inject(RouteErrorsService);
  readonly platformId = inject(PLATFORM_ID)

  readonly isClient = computed<boolean>(() => {
    return isPlatformBrowser(this.platformId)
  })
}
