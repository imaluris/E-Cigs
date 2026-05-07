import { Component, OnInit, ViewChild, OnChanges } from '@angular/core';
import { MatSidenav } from '@angular/material/sidenav';
import { OrdersDTO } from 'src/dto/ordersdto';
import { ProductDTO } from 'src/dto/productdto';
import { PurchasedDTO } from 'src/dto/purchaseddto';
import { ShopDTO } from 'src/dto/shopdto';
import { ProductService } from 'src/service/product.service';
import { SidenavService } from 'src/service/sidenav.service';
import { OrdersService } from '../../service/orders.service';
import { UserDTO } from 'src/dto/userdto';
import { Usertype } from 'src/dto/usertype';
import { PurchasedService } from 'src/service/purchased.service';
import { Router } from '@angular/router';
import { DataService } from 'src/service/dataservice';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})
export class UserComponent implements OnInit,OnChanges {
  @ViewChild('sidenav') sidenav!: MatSidenav;
  cartList: ProductDTO[] = []
  subtotal: number = 0;
  total: number = 0
  shopDTO: ShopDTO;
  ordersDTO: OrdersDTO;
  purchasedDTO: PurchasedDTO;
  lastOrder: OrdersDTO;
  productexist: boolean = false;

  constructor(private sidenavservice: SidenavService, private productservice: ProductService, private ordersservice: OrdersService, private purchasedservice: PurchasedService, private router: Router, private dataservice: DataService) {
    this.cartList = [];
    this.shopDTO = new ShopDTO(0,"","","","","","");
    this.ordersDTO = new OrdersDTO(0,new Date(0),0);
    this.lastOrder = new OrdersDTO(0,new Date(0),0);
    this.purchasedDTO = new PurchasedDTO(0);
  }

  ngOnInit(): void {
    this.sidenavservice.openSidenav$.subscribe(() => {
      this.updateCart();
      this.updateTotal();
      this.sidenav.open();
    });
  }

  close() {
    this.sidenav.close();
  }

  ngOnChanges(){
  }

  removeFromCart(id: number) {
    let liststring = localStorage.getItem("cartProducts");
    let temp: number = 0;

    if (liststring != null) {
      this.cartList = JSON.parse(liststring)
    }

    for (let i = 0; i < this.cartList.length; i++) {
      if (this.cartList[i].id == id) {
        temp = i;
        i = this.cartList.length;
      }
    }

    this.cartList.splice(temp, 1);
    localStorage.removeItem("cartProducts");
    localStorage.setItem("cartProducts", JSON.stringify(this.cartList));
    this.updateCart();
    this.updateTotal();
  }

  updateCart() {
    let liststring = localStorage.getItem("cartProducts");
    if (liststring?.length != null && liststring.length > 2) {

      this.productexist = true
      this.cartList = JSON.parse(liststring)
      for (let i = 0; i < this.cartList.length; i++) {
        this.subtotal += this.cartList[i].price;
      }
      this.total = this.subtotal + 5;
    } else {
      this.cartList = [];
      this.productexist = false;
    }
  }

  updateTotal() {
    this.total = 0;
    this.subtotal = 0;

    for (let i = 0; i < this.cartList.length; i++) {
      this.subtotal += this.cartList[i].price;
    }
    if(this.subtotal > 0){
      this.total = this.subtotal + 5;
    }
  }

  buyProducts(){
    //PRENDO L'USERDTO DA METTERE NELL'ORDINE
    let userDTO = new UserDTO(0,"","",Usertype.USER);
    const currentuser = localStorage.getItem('currentUser')
    if(currentuser!=null){
      userDTO = JSON.parse(currentuser);
    }

    let liststring = localStorage.getItem("cartProducts");
    if (liststring != null && liststring.length != 0) {
      this.cartList = JSON.parse(liststring)
      //PRENDO LO SHOPDTO DA METTERE NELL'ORDINE
      this.shopDTO = this.cartList[0].shop
      //PRENDO LA DATA DA METTERE NELL'ORDINE
      let date = new Date();
      //CREO L'ORDINE DTO DA INSERIRE
      this.ordersDTO = new OrdersDTO(0,new Date(date.getFullYear(),date.getMonth(),date.getDate(),date.getHours()+2,date.getMinutes(),date.getSeconds(),date.getMilliseconds()),this.total);
      this.ordersDTO.setShopDTO(this.shopDTO);
      this.ordersDTO.setUserDTO(userDTO);
      this.ordersservice.insert(this.ordersDTO).subscribe((order) => {
        if(order != null){
          this.ordersDTO = order;
          this.purchased();
        }
      });
    }
    this.updateTotal();
  }

  private purchased() {
     //creato l'ordine devo inserire tutti i prodotti/ordine nella tabella purchased
    let purchased = new PurchasedDTO(0);
    this.ordersservice.lastorder().subscribe((order) => {
      if (order != null) {
        this.lastOrder = order;
        purchased.setOrdersDTO(this.lastOrder);
        for (let i = 0; i < this.cartList.length; i++) {
          console.log("cartlist", this.cartList);
          purchased.setProductDTO(this.cartList[i]);
          console.log("prima di inserti",purchased);
          this.purchasedservice.insert(purchased).subscribe((product) => {
            if (i === this.cartList.length - 1) {
              localStorage.removeItem("cartProducts");
              this.close();
              this.router.navigate(['/user/order-confirm']);
            }
          });
        }
      }
    });
  }



}
