import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIcon } from "@angular/material/icon";
import { MatMenuModule } from '@angular/material/menu';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { RouterLinkWithHref } from '@angular/router';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-theme-button',
  imports: [MatButtonModule, MatMenuModule, RouterLinkWithHref, MatIcon, MatSlideToggleModule],
  templateUrl: './theme-button.html',
  styleUrl: './theme-button.scss',
})
export class ThemeButton {
  readonly theme = inject(ThemeService);
}
