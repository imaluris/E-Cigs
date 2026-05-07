import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';




@Component({
  selector: 'confirm-add-dialog',
  templateUrl: './confirm-add-dialog.component.html',
  styleUrls: ['./confirm-add-dialog.component.css'],
  standalone: true,
  imports: [MatDialogModule, MatButtonModule,MatIconModule],
})
export class ConfirmAddDialogComponent {
  constructor(public dialogRef: MatDialogRef<ConfirmAddDialogComponent>) {}
}
