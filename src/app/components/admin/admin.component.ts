import { Component, inject } from '@angular/core';
import { UserService } from '../../services/user.service';
import { MatTabsModule } from '@angular/material/tabs';
import { MatButtonModule } from '@angular/material/button';
import { Router, RouterOutlet } from '@angular/router';
import { SpaLinkDirective } from '../../directives/spa-link.directive';

@Component({
    selector: 'app-admin',
    templateUrl: './admin.component.html',
    styleUrl: './admin.component.scss',
    imports: [MatTabsModule, MatButtonModule, RouterOutlet, SpaLinkDirective]
})

/**
 * Panel admina
 */
export class AdminComponent {
  /**
   * Serwis ze stanem zalogowania
   */
  readonly userService = inject(UserService);

  /**
   * Router
   */
  readonly router = inject(Router);

  /**
   * Ścieżki admina
   */
  readonly adminNav = [
    {href: "tournaments", label: "Turnieje"},
    {href: "posts", label: "Posty"},
    {href: "settings", label: "Ustawienia"},
    {href: "statute", label: "Regulamin"},
    {href: "partners", label: "Partnerzy"},
    {href: "banners", label: "Banery"},
    {href: "photos", label: "Zdjęcia"},
    {href: "faq", label: "FAQ"},
    {href: "matches", label: "Mecze"},
  ]
}
