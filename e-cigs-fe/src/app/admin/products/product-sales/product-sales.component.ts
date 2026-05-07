import { Component, OnInit } from '@angular/core';
import { ChartData, ChartType, Color, ChartOptions, ChartDataset } from 'chart.js';
import { IStatisticDTO } from 'src/dto/istatistic';
import { StatisticDateRangeDTO } from 'src/dto/statisticdaterangedto';
import { UserDTO } from 'src/dto/userdto';
import { ProductService } from 'src/service/product.service';
import { ShopService } from 'src/service/shop.service';

@Component({
  selector: 'product-sales',
  templateUrl: './product-sales.component.html',
  styleUrls: ['./product-sales.component.css']
})
export class ProductSalesComponent implements OnInit{

  statisticsrengedto!: StatisticDateRangeDTO;
  istatistic: IStatisticDTO[] = [];
  user!: UserDTO;
  daysofthismonth: number[]=[];
  daysofmonthzeros: number[];

  lineChartData: ChartData = {
    datasets: [],
    labels: []
  };
  lineChartOptions: ChartOptions = {
     responsive: true,
     elements: {
      line: {
        borderColor: 'green',
        tension: 0.2,
        backgroundColor: 'rgba(100, 255, 100, 0.2)',
        fill: true
      }
    }
  };
  lineChartLegend = false;
  lineChartType: ChartType = 'line';

  constructor(private productservice: ProductService, private shopservice: ShopService){
    this.statisticsrengedto = new StatisticDateRangeDTO('','','','','','');
    this.daysofthismonth = [];
    this.istatistic = [];
    this.daysofmonthzeros=[];
  }



ngOnInit(): void {
  {
    const currentuser = localStorage.getItem('currentUser')
    if(currentuser!=null){
      this.user = JSON.parse(currentuser);
      this.getStatistic();
    }
  }
}

getStatistic(): void{
  this.shopservice.readfromuser(this.user.id).subscribe((shop) =>{
    if(shop != null){
      const date = new Date();
      const currentYear = date.getFullYear();
      const currentMonth = date.getMonth()+1;
      const currentDay = date.getDate() +1;
      this.statisticsrengedto.minDay='1';
      this.statisticsrengedto.maxDay=currentDay.toString();
      this.statisticsrengedto.maxMonth=currentMonth.toString();
      this.statisticsrengedto.minMonth=currentMonth.toString();
      this.statisticsrengedto.maxYear= currentYear.toString();
      this.statisticsrengedto.minYear= currentYear.toString();
      this.statisticsrengedto.setShopDTO(shop);
      this.productservice.getstatisticfromrange(this.statisticsrengedto).subscribe((statistics) =>{
        if(statistics.length > 0){
          this.istatistic = statistics;
          for(let i=1;i<=currentDay;i++){
            this.daysofthismonth[i]=i;
            this.daysofmonthzeros[i]=0;
          }
          
          for(let j=0;j<this.istatistic.length;j++){
            for(let i=0;i<this.daysofmonthzeros.length;i++){
              if(this.istatistic[j].dayOfMonth === this.daysofthismonth[i]){
                this.daysofmonthzeros[i]=this.istatistic[j].soldProductsCount;
              }
            }
          }
          this.daysofthismonth.pop();
          const dataset: ChartDataset = { data: this.daysofmonthzeros, label:"vendite" };
          this.lineChartData.labels=this.daysofthismonth;
          this.lineChartData.datasets.push(dataset);
        }
      });
    }
  });
}
}
