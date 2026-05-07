import { DatePipe } from '@angular/common';
import { Component, EventEmitter, Output,AfterViewInit, Input } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { ProductDTO } from 'src/dto/productdto';
import { ProductService } from 'src/service/product.service';
import { ActivatedRoute, ActivatedRouteSnapshot } from '@angular/router';
import { OrdersDTO } from 'src/dto/ordersdto';
import { OrdersService } from 'src/service/orders.service';


@Component({
  selector: 'user-order-detail',
  templateUrl: './user-order-detail.component.html',
  styleUrls: ['./user-order-detail.component.css']
})
export class UserOrderDetailComponent implements AfterViewInit{
  defaultImageUrl: string = '/../assets/sigaretta1.jpg';
  displayedColumns1: string[] = ['PRODOTTO', 'TIPOLOGIA', 'PREZZO'];
  displayedColumns2: string[] = ['SPEDIZIONE', 'TOTALE'];
  productsList: ProductDTO[] = [];
  dataSource!: MatTableDataSource<ProductDTO>;
  id_order: any =0;
  orderdto: OrdersDTO;
  total: number=0;
  spedition: number = 5.00;


  constructor(private productservice: ProductService,private ordersservice: OrdersService, private router: Router, private datePipe: DatePipe,private route: ActivatedRoute){
    this.orderdto = new OrdersDTO(0,new Date, 0);
  }


  ngAfterViewInit()
  {
    const snapshot: ActivatedRouteSnapshot = this.route.snapshot;
     this.id_order = snapshot.paramMap.get('id_order');

    this.productservice.readfromorder(this.id_order).subscribe((products) => {
      if(products!=null) {
        this.productsList=products;
        this.setImageUrls(products);
        this.dataSource = new MatTableDataSource<ProductDTO>(products);
        console.log(products)
        for(var i=0; i<products.length;i++){
          this.total+=products[i].price;

        }
        this.total= this.total + this.spedition;
      }
  });

  this.ordersservice.read(this.id_order).subscribe((order) => {
    if(order != null) {
      this.orderdto = order;
      console.log("data:",this.orderdto.orderdate);
  }
});
}

  back(){
    this.router.navigate(['user/user-dashboard/user-orders-list']);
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
