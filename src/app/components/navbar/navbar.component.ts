import { Component, inject, signal } from '@angular/core';
import {MatTabsModule} from '@angular/material/tabs';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {MatToolbarModule} from '@angular/material/toolbar';
import { Router } from '@angular/router';
import {MatSidenavModule} from '@angular/material/sidenav';
import { DialogComponent } from '../dialog/dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { ConfigStore } from '../../store/config.store';
import { WidthService } from '../../services/width-service.service';
import { MatListModule } from '@angular/material/list'
import { SpaLinkDirective } from '../../directives/spa-link.directive';
import { ThemeButton } from "../theme-button/theme-button";
import * as utils from "../../services/utils"

@Component({
    selector: 'app-navbar',
    imports: [MatTabsModule, MatToolbarModule, MatButtonModule, MatIconModule, MatSidenavModule, MatListModule, SpaLinkDirective, ThemeButton],
    templateUrl: './navbar.component.html',
    styleUrl: './navbar.component.scss'
})
/**
 * Navbar
 */
export class NavbarComponent {

  /**
   * Moduł ścieżek Angular
   */
  readonly router: Router = inject(Router);

  /**
   * Dialog do pytania użytkowika czy chce wyjść
   */
  readonly dialog = inject(MatDialog);

  /**
   * Konfiguracja strony
   */
  readonly config = inject(ConfigStore)

  /**
   * Szerokość okna
   */
  readonly width = inject(WidthService)

  /**
   * Obecny index strony
   */
  index = signal(0)

  /**
   * Obecna data
   */
  dateNow = Date.now();

  parseDate = utils.parseDate;

  /**
   * Przechodzenie do strony, zatrzymywanie użytkowika jeśli zaczął wypełniać formularz
   * @param route - droga gdzie iść
   */
  goToRoute(route: string){
    if(this.router.url == '/zapisy' && route != 'zapisy' && !this.config.isTurnament() && Date.now() > Date.parse(this.config.registerBegin()) && Date.now() < Date.parse(this.config.registerEnd())){
      this.dialog.open(DialogComponent, {data: {title: 'Jesteś pewien?', message: 'Czy na pewno chcesz opuścić stronę (dane nie zostaną zapisane)?'}}).afterClosed().subscribe((result:any) => {
        if(result)
          this.router.navigateByUrl(`/${route}`)
        });
    }else
      this.router.navigateByUrl(`/${route}`)
  }
}
