import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { UserComponent } from './user.component';
import { UserDashboardComponent } from './user-dashboard/user-dashboard.component';
import { UserDetailComponent } from './user-detail/user-detail.component';
import { UserOrdersListComponent } from './user-orders-list/user-orders-list.component';
import { UserOrderDetailComponent } from './user-order-detail/user-order-detail.component';
import { UserShopsListComponent } from './user-shops-list/user-shops-list.component';
import { UserProductListComponent } from './user-product-list/user-product-list.component';
import { UserUpdateProfileComponent } from './user-update-profile/user-update-profile.component';
import { HeaderComponent } from '../layout/header/header.component';
import { UserProductDetailComponent } from '../user/user-product-detail/user-product-detail.component';
import { OrderConfirmComponent } from './order-confirm/order-confirm.component';




const routes: Routes = [
  {path:'user', component:UserComponent, children:[
    { path:'user-dashboard', component: UserDashboardComponent,children:[
      { path:'user-orders-list', component: UserOrdersListComponent},
      { path:'user-orders-detail/:id_order', component: UserOrderDetailComponent },
    ]},
    { path:'user-update-profile', component: UserUpdateProfileComponent},
    { path:'user-detail', component: UserDetailComponent},
    { path:'user-shops-list', component: UserShopsListComponent},
    { path:'user-product-list/:id_shop', component: UserProductListComponent},
    { path:'product-detail/:id_product', component: UserProductDetailComponent},
    { path:'order-confirm', component: OrderConfirmComponent}  ]}
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports:[RouterModule]
})
export class UserRoutingModule { }
