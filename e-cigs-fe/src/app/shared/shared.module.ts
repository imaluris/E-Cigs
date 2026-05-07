import {NgModule } from '@angular/core';
import {CommonModule } from '@angular/common';
import {LoginComponent } from 'src/app/shared/login/login.component';
import {MatButtonModule} from '@angular/material/button';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {MatIconModule} from '@angular/material/icon';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {BrowserAnimationsModule, NoopAnimationsModule} from '@angular/platform-browser/animations';
import {SharedRoutingModule} from './shared-routing.module';
import { RegistrationComponent } from './registration/registration.component';
import {MatStepperModule} from '@angular/material/stepper';
import {MatSelectModule} from '@angular/material/select';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatDialogModule} from '@angular/material/dialog';
import {MatCardModule} from '@angular/material/card';
import { LayoutModule } from '../layout/layout.module';
import { UserRoutingModule } from '../user/user-routing.module';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { FlexLayoutModule } from '@angular/flex-layout';
import { MatNativeDateModule } from '@angular/material/core';
import { RouterModule } from '@angular/router';


import { BrowserModule } from '@angular/platform-browser';
import { MaterialModule } from '../material-module/material-module.module';
import { AdminModule } from '../admin/admin.module';
import { UserModule } from '../user/user.module';










@NgModule({
  declarations: [LoginComponent, RegistrationComponent],
  imports: [
    CommonModule,
    LayoutModule,
    ReactiveFormsModule,
    FormsModule,
    SharedRoutingModule,
    MaterialModule,
    MatCardModule,
    UserRoutingModule,
    MatTableModule,
    MatSortModule,
    FlexLayoutModule,
    MatNativeDateModule,
    RouterModule,
    MatFormFieldModule,
    MatInputModule,
    MatCheckboxModule,
    MatButtonModule,
    MatStepperModule,
    BrowserAnimationsModule,
    MatIconModule,
    MatSelectModule,
    MatDatepickerModule,
    MatDialogModule,
    BrowserModule,
    UserModule,
    AdminModule
  ],
  exports:[]
})
export class SharedModule { }
