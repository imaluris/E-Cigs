import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';




@Component({
  selector: 'confirm-update-dialog',
  templateUrl: './confirm-update-dialog.component.html',
  styleUrls: ['./confirm-update-dialog.component.css'],
  standalone: true,
  imports: [MatDialogModule, MatButtonModule,MatIconModule],
})
export class ConfirmUpdateDialogComponent {
  constructor(public dialogRef: MatDialogRef<ConfirmUpdateDialogComponent>) {}
}
