import { NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { AdminRoutingModule } from './admin-routing.module';
import { AdminComponent } from './admin.component';
import { LayoutModule } from '../layout/layout.module';
import { ProfileComponent } from './profile/profile.component';
import { ProductsComponent } from './products/products.component';
import { NewproductComponent } from './newproduct/newproduct.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UpdateshopComponent } from './updateshop/updateshop.component';
import { UpdateProfileAdminComponent } from './updateprofileadmin/updateprofileadmin.component';
import { DialogdeleteprofileComponent } from './dialogs/dialogdeleteprofileadmin/dialogdeleteprofileadmin.component';
import { DialogupdateprofileComponent } from './dialogs/dialogupdateprofile/dialogupdateprofile.component';
import { ProductSalesComponent } from './products/product-sales/product-sales.component';
import { TotalProductsComponent } from './products/total-products/total-products.component';
import { ProductListComponent } from './products/product-list/product-list.component';
import { UsersComponent } from './users/users.component';
import { MaterialModule } from '../material-module/material-module.module';
import { UpdateproductComponent } from './updateproduct/updateproduct.component';
import { NgChartsModule } from 'ng2-charts';
import { AdminProductDetailComponent } from './admin-product-detail/admin-product-detail.component';
import { UserdetailadminComponent } from './users/userdetailadmin/userdetailadmin.component';
import { DialogdeleteuserprofileComponent } from './dialogs/dialogdeleteuserprofile/dialogdeleteuserprofile.component';
import { DialogprofiledeletedsuccessComponent } from './dialogs/dialogprofiledeletedsuccess/dialogprofiledeletedsuccess.component';
import { BytesToMbPipe } from './pipes/bytes-to-mb-pipe';
import { DialogdeleteproductComponent } from './dialogs/dialogdeleteproduct/dialogdeleteproduct.component';
import { DialogdeleteproductsuccessComponent } from './dialogs/dialogdeleteproductsuccess/dialogdeleteproductsuccess.component';
import { DialogshopupdatedComponent } from './dialogs/dialogshopupdated/dialogshopupdated.component';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { JwtInterceptor } from 'src/service/jwt-interceptor.service';

@NgModule({
  declarations: [
    AdminComponent,
    ProfileComponent,
    ProductsComponent,
    NewproductComponent,
    UpdateProfileAdminComponent,
    UpdateshopComponent,
    DialogdeleteprofileComponent,
    DialogupdateprofileComponent,
    UsersComponent,
    ProductSalesComponent,
    TotalProductsComponent,
    ProductListComponent,
    UpdateproductComponent,
    UserdetailadminComponent,
    DialogdeleteuserprofileComponent,
    DialogprofiledeletedsuccessComponent,
    BytesToMbPipe,
    AdminProductDetailComponent,
    DialogdeleteproductComponent,
    DialogdeleteproductsuccessComponent,
    DialogshopupdatedComponent
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
    LayoutModule,
    FormsModule,
    ReactiveFormsModule,
    MaterialModule,
    NgChartsModule
  ],
  providers: [DatePipe, { provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true }],
})
export class AdminModule {}
