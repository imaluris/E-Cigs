import { DatePipe } from '@angular/common';
import { Component, AfterViewInit } from '@angular/core';
import { ActivatedRoute, ActivatedRouteSnapshot, Router } from '@angular/router';
import { mergeAll } from 'rxjs';
import { ImageDTO } from 'src/dto/imagedto';
import { ProductDTO } from 'src/dto/productdto';
import { ProductService } from 'src/service/product.service';


@Component({
  selector: 'user-product-list',
  templateUrl: './user-product-list.component.html',
  styleUrls: ['./user-product-list.component.css']
})

export class UserProductListComponent implements AfterViewInit{
  defaultImageUrl:string="/../assets/sigaretta1.jpg"
  productList: ProductDTO[] = [];
  uniqueTypes: string[] = [];
  filteredItems: ProductDTO[] = [];
  id_shop: any =0;
  selectedFilterType!: string;
  selectedFilterPrice!: number;
  inputSearch!: string;
  isFilterTypeActive: boolean = false;
  isFilterPriceActive: boolean = false;



  constructor(private productservice: ProductService, private router: Router, private datePipe: DatePipe,private route: ActivatedRoute){

  }

  ngAfterViewInit()
  {

  const snapshot: ActivatedRouteSnapshot = this.route.snapshot;
    this.id_shop = snapshot.paramMap.get('id_shop');

    this.productservice.getallshopproducts(this.id_shop).subscribe((products) => {
      if(products!=null) {
        this.productList=products;
        this.filteredItems=products;
        this.uniqueTypes = this.productList.map(product => product.type)
        .filter((value, index, self) => self.indexOf(value) === index);
        this.setImageUrls(this.productList);
      }
    });

  }

  filterItemsType(selectedValue: string){
    if (selectedValue && this.isFilterPriceActive===false) {
      this.selectedFilterType = selectedValue;
      this.isFilterTypeActive=true;
      this.filteredItems = this.productList.filter(product =>
        this.applyFilterType(product.type));
    }else if(selectedValue && this.isFilterPriceActive===true){
      this.isFilterTypeActive=true;
      if(this.selectedFilterType !== selectedValue){
        this.selectedFilterType = selectedValue;
        this.filteredItems = this.productList.filter(product =>
        this.applyFilterType(product.type));
        this.filterItemsPrice(this.selectedFilterPrice);
      } else{
        this.selectedFilterType = selectedValue;
        this.filteredItems = this.filteredItems.filter(product =>
        this.applyFilterType(product.type));
      }
    }else {
      this.isFilterTypeActive=false;
      this.filteredItems = [...this.productList];
    }
  }

  filterItemsPrice(selectedValue: number){
    if (selectedValue && this.isFilterTypeActive===false) {
      this.selectedFilterPrice = selectedValue;
      this.isFilterPriceActive=true;
      this.filteredItems = this.productList.filter(product =>
        this.applyFilterPrice(product.price));
    } else if(selectedValue && this.isFilterTypeActive===true){
        this.isFilterPriceActive=true;
        if(this.selectedFilterPrice !== selectedValue){
          this.selectedFilterPrice = selectedValue;
          this.filteredItems = this.productList.filter(product =>
          this.applyFilterPrice(product.price));
          this.filterItemsType(this.selectedFilterType);
        } else {
          this.selectedFilterPrice = selectedValue;
          this.filteredItems = this.filteredItems.filter(product =>
            this.applyFilterPrice(product.price));
        }
    } else {
      this.isFilterPriceActive=false;
      this.filteredItems = [...this.productList];
    }
  }

  private applyFilterType(item: string): boolean {
    switch (this.selectedFilterType) {
      case 'sigaretta':
        return item.includes('sigaretta');
      case 'accessorio':
        return item.includes('accessorio');
      case 'ricambio':
        return item.includes('ricambio');
      case 'liquido':
        return item.includes('liquido');
      case 'all':
        return item.includes('')
      default:
        return false;
    }
  }

  private applyFilterPrice(item: number): boolean {
    switch (this.selectedFilterPrice) {
      case 300:
        return item < 300;
      case 20:
        return item < 20;
      case 50:
        return item < 50;
      case 100:
        return item < 100;
      case 200:
        return item < 200;
      default:
        return false;
    }
  }

  search(input: string){
    this.productservice.filter(input,this.id_shop).subscribe((products) => {
      if(products!=null) {
        this.productList=products;
        this.filteredItems=products;
      }
  });
  }

  detailProduct(id_product: number){
    this.router.navigate(['user/product-detail', id_product]);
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
