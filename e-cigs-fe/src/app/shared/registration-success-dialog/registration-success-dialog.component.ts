import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';




@Component({
  selector: 'app-registration-success-dialog',
  templateUrl: './registration-success-dialog.component.html',
  styleUrls: ['./registration-success-dialog.component.css'],
  standalone: true,
  imports: [MatDialogModule, MatButtonModule,MatIconModule,RouterModule],
})
export class RegistrationSuccessDialogComponent {
  constructor(public dialogRef: MatDialogRef<RegistrationSuccessDialogComponent>) {}
}
