import { Component, Inject } from '@angular/core';
import { MAT_SNACK_BAR_DATA } from '@angular/material/snack-bar';
import { MatIcon } from "@angular/material/icon";

@Component({
  selector: 'snackbar-success',
  imports: [MatIcon],
  template: `
    <span style="display: flex; gap: 1rem; flex-direction: row">
      <mat-icon class="icon">check</mat-icon>
      {{data}}
    </span>
  `,
  styles:`
    .icon {
      color: green;
    }

    .icon svg {
        fill: green;
    }
  `
})
export class SnackBarSuccessComponent {
  constructor(@Inject(MAT_SNACK_BAR_DATA) public data: string) { }
}
