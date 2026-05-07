import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AdminComponent } from './admin.component';
import { ProfileComponent } from './profile/profile.component';
import { ProductsComponent } from './products/products.component';
import { NewproductComponent } from './newproduct/newproduct.component';
import { UpdateshopComponent } from './updateshop/updateshop.component';
import { UpdateProfileAdminComponent } from './updateprofileadmin/updateprofileadmin.component';
import { UsersComponent } from './users/users.component';
import { ProductListComponent } from './products/product-list/product-list.component';
import { ProductSalesComponent } from './products/product-sales/product-sales.component';
import { TotalProductsComponent } from './products/total-products/total-products.component';
import { UpdateproductComponent } from './updateproduct/updateproduct.component';
import { UserdetailadminComponent } from './users/userdetailadmin/userdetailadmin.component';
import { AdminProductDetailComponent } from './admin-product-detail/admin-product-detail.component';


const routes: Routes = [
  {path:'admin', component:AdminComponent, children:[
    {path:'profile', component: ProfileComponent },
    {path:'products',component:ProductsComponent, children:[
      {path:'total', component: TotalProductsComponent },
      {path:'sales', component: ProductSalesComponent },
      {path:'list', component: ProductListComponent }
    ]},
    {path:'newproduct',component:NewproductComponent},
    {path:'updateprofile',component:UpdateProfileAdminComponent},
    {path:'updateshop',component:UpdateshopComponent},
    {path:'users',component:UsersComponent},
    {path: 'updateproduct/:id_product', component:UpdateproductComponent},
    {path:'userdetailadmin/:id_user', component: UserdetailadminComponent},
    { path:'product-detail/:id_product', component: AdminProductDetailComponent},

  ]},


];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports:[RouterModule]
})
export class AdminRoutingModule { }
