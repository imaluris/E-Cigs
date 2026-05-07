import { Component, OnInit } from '@angular/core';
import { ChartData, ChartOptions, ChartType  } from 'chart.js';
import { ProductService } from '../../../../service/product.service';
import { ProductDTO } from 'src/dto/productdto';
import { UserDTO } from 'src/dto/userdto';
import { Usertype } from 'src/dto/usertype';
import { ShopService } from 'src/service/shop.service';
import { ShopDTO } from 'src/dto/shopdto';


@Component({
  selector: 'total-products',
  templateUrl: './total-products.component.html',
  styleUrls: ['./total-products.component.css']
})
export class TotalProductsComponent implements OnInit{
  type!: string[];
  chartLabels!: string[]
  productList: ProductDTO[] = [];
  user: UserDTO;
  shopDTO: ShopDTO;


  constructor(private productservice: ProductService, private shopservice: ShopService){
    this.user = new UserDTO(0,"","",Usertype.USER);
    this.shopDTO = new ShopDTO(0,"","","","","","");
  }
  
  chartData: ChartData = {
    labels: [],
    datasets: [
      {
        data: [],
        backgroundColor: ['rgba(143, 0, 245,1)', 'rgba(192, 113, 249,1)', 'rgba(225, 183, 255, 0.853)','rgba(250, 160, 240, 0.7)']
      }
    ]
  };
  chartType: ChartType = 'doughnut';
  chartOptions: ChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
  };

  lineChartLegend = false;


  ngOnInit(): void {
    const currentuser = localStorage.getItem('currentUser')
    if(currentuser!=null){
      this.user = JSON.parse(currentuser);
      this.shopservice.readfromuser(this.user.id).subscribe((shop) => {
        this.shopDTO = shop;
        this.productservice.getallshopproducts(this.shopDTO.id).subscribe((products) =>{
          if(products.length > 0){
            this.productList = products;
            this.getType();
            this.getCont();
          }
        });
      });
    }
  }

  getType(){
     this.chartLabels = this.productList.map(product => product.type).filter((valore, indice, array) => array.indexOf(valore) === indice);
     this.chartData.labels = this.chartLabels;
  }

  getCont(){
    const conteggi: Record<string, number> = this.productList.reduce((acc, product) => {
      const valore = product.type;
      if (acc[valore]) {
        acc[valore] += 1;
      } else {
        acc[valore] = 1;
      }
      return acc;
    }, {} as Record<string, number>);

    const arrayConteggi = Object.values(conteggi);
    this.chartData.datasets[0].data = arrayConteggi;
  }
  
}
