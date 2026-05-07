import { Component, OnInit } from '@angular/core';
import { OrdersDTO } from 'src/dto/ordersdto';
import { ShopDTO } from 'src/dto/shopdto';
import { UserDTO } from 'src/dto/userdto';
import { Usertype } from 'src/dto/usertype';
import { DataService } from 'src/service/dataservice';
import { ProductDTO } from '../../../dto/productdto';
import { OrdersService } from 'src/service/orders.service';
import { CustomerDataDTO } from 'src/dto/customerdatadto';
import { CustomerDataService } from 'src/service/customerdata.service';
import { ProductService } from 'src/service/product.service';

@Component({
  selector: 'order-confirm',
  templateUrl: './order-confirm.component.html',
  styleUrls: ['./order-confirm.component.css'],
})
export class OrderConfirmComponent implements OnInit {
  defaultImageUrl: string = '/../assets/sigaretta1.jpg';

  userDTO: UserDTO;
  customerDTO: CustomerDataDTO;
  confirmList: ProductDTO[] = [];
  lastOrder: OrdersDTO;
  subtotal: number = 0;
  total: number = 0;

  constructor(
    private dataservice: DataService,
    private ordersservice: OrdersService,
    private customerservice: CustomerDataService,
    private productservice: ProductService
  ) {
    this.userDTO = new UserDTO(0, '', '', Usertype.USER);
    this.confirmList = [];
    this.lastOrder = new OrdersDTO(0, new Date(0), 0);
    this.customerDTO = new CustomerDataDTO(
      0,
      '',
      '',
      new Date(0),
      '',
      '',
      '',
      '',
      ''
    );
  }

  ngOnInit(): void {
    let currentuser = localStorage.getItem('currentUser');
    if (currentuser != null) {
      this.userDTO = JSON.parse(currentuser);
    }

    this.ordersservice.lastorder().subscribe((order) => {
      this.lastOrder = order;
      this.productservice.readfromorder(order.id).subscribe((products) => {
        if (products.length > 0) {
          this.confirmList = products;
          this.setImageUrls(products);
          this.total = this.lastOrder.total;
          this.subtotal = this.lastOrder.total - 5;
        }
      });
    });

    this.customerservice.readfromuser(this.userDTO.id).subscribe((customer) => {
      this.customerDTO = customer;
    });
  }
      //reperite dal backend le immagini e chiamato il metodo per settare la preview
      setImageUrls(productList:ProductDTO[]){
        for(let i=0;i<productList.length;i++){
          if(productList[i].images.length>0){
            //prendi immagine alla prima posizione
            this.productservice.getchosenimage(productList[i].id,0).subscribe((image)=>{
              if(image!==null){
                //l'attributo description non verrà mai visualizzato nella lista prodotti
                //lo utilizzo per associare il singolo url dell'immagine principale al dto
                productList[i].description=URL.createObjectURL(image);
              }else{
                productList[i].description=this.defaultImageUrl;
              }
            })
          }else{
            productList[i].description=this.defaultImageUrl;
          }
        }
      }
}
