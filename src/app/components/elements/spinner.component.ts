import { Component } from '@angular/core';
import { MatProgressSpinner } from "@angular/material/progress-spinner";

@Component({
  selector: 'app-spinner',
  imports: [MatProgressSpinner],
  template: '<span class="center-spinner"><mat-spinner/></span>',
})
export class SpinnerComponent {}
