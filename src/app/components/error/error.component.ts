import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { RouteErrorsService } from '../../services/route-errors.service';

@Component({
  selector: 'app-error',
  imports: [MatButtonModule],
  templateUrl: './error.component.html',
  styleUrl: './error.component.scss'
})
export class ErrorComponent {
  /**
   * Serwis błędów
   */
  readonly errorService = inject(RouteErrorsService);
}
