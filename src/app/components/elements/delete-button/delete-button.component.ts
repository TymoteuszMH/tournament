import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIcon } from "@angular/material/icon";

@Component({
  selector: 'delete-button',
  imports: [MatIcon, MatButtonModule],
  styleUrl: './delete-button.component.scss',
  template: `
    <button mat-flat-button class="button-warn button-only-icon delete-btn" (click)="click">
      <mat-icon class="m-0">delete</mat-icon>
    </button>
  `,
})
export class DeteleButtonComponent {
  /**
   * Event kliknięcia
   */
  @Output() click = new EventEmitter<any>();
}
