import { Component, Inject } from '@angular/core';
import { MAT_SNACK_BAR_DATA } from '@angular/material/snack-bar';
import { MatIcon } from "@angular/material/icon";

@Component({
  selector: 'snackbar-error',
  imports: [MatIcon],
  template: `
    <span style="display: flex; gap: 1rem; flex-direction: row">
      <mat-icon class="icon">error</mat-icon>
      {{data}}
    </span>
  `,
  styles:`
    .icon {
      color: red;
    }

    .icon svg {
        fill: red;
    }
  `
})
export class SnackBarErrorComponent {
  constructor(@Inject(MAT_SNACK_BAR_DATA) public data: string) { }
}
