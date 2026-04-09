import { Component, Inject } from '@angular/core';
import { MAT_SNACK_BAR_DATA } from '@angular/material/snack-bar';
import { MatIcon } from "@angular/material/icon";

@Component({
  selector: 'snackbar-warning',
  imports: [MatIcon],
  template: `
    <span style="display: flex; gap: 1rem; flex-direction: row">
      <mat-icon class="icon">warning</mat-icon>
      {{data}}
    </span>
  `,
  styles:`
    .icon {
      color: yellow;
    }

    .icon svg {
      fill: yellow;
    }
  `
})
export class SnackBarWarningComponent {
  constructor(@Inject(MAT_SNACK_BAR_DATA) public data: string) { }
}
