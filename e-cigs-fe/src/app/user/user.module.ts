import { NgModule,CUSTOM_ELEMENTS_SCHEMA, } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { UserDashboardComponent } from './user-dashboard/user-dashboard.component';
import { UserComponent } from './user.component';
import { UserRoutingModule } from './user-routing.module';
import { LayoutModule } from '../layout/layout.module';
import { UserDetailComponent } from './user-detail/user-detail.component';
import { UserOrdersListComponent } from './user-orders-list/user-orders-list.component';
import { UserOrderDetailComponent } from './user-order-detail/user-order-detail.component';
import { UserShopsListComponent } from './user-shops-list/user-shops-list.component';
import { UserProductListComponent } from './user-product-list/user-product-list.component';
import { FormsModule, ReactiveFormsModule} from '@angular/forms';
import { FlexLayoutModule } from "@angular/flex-layout";
import { UserUpdateProfileComponent } from './user-update-profile/user-update-profile.component';
import { DialogdeleteprofileUserComponent } from './dialogdeleteprofile/dialogdeleteprofile.component';
import { MaterialModule } from '../material-module/material-module.module';
import { DialogupdateprofileUserComponent } from './dialogupdateprofileuser/dialogupdateprofileuser.component';
import { OrderConfirmComponent } from './order-confirm/order-confirm.component';
import { UserProductDetailComponent } from './user-product-detail/user-product-detail.component';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { JwtInterceptor } from 'src/service/jwt-interceptor.service';






@NgModule({
  declarations: [
    UserDashboardComponent,
    UserComponent,
    UserDetailComponent,
    UserOrdersListComponent,
    UserOrderDetailComponent,
    UserShopsListComponent,
    UserProductListComponent,
    DialogdeleteprofileUserComponent,
    DialogupdateprofileUserComponent,
    UserUpdateProfileComponent,
    OrderConfirmComponent,
    UserProductDetailComponent
   ],
  imports: [
    CommonModule,
    UserRoutingModule,
    LayoutModule,
    FormsModule,
    FlexLayoutModule,
    FormsModule,
    ReactiveFormsModule,
    MaterialModule
  ],
  providers: [DatePipe, { provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true }],
  schemas:[CUSTOM_ELEMENTS_SCHEMA],
})
export class UserModule { }
