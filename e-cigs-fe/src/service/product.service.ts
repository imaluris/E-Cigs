import { Injectable } from '@angular/core';
import { AbstractService } from './abstractservice';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs/internal/Observable';
import { environment } from 'src/environments/environment';
import { ProductDTO } from 'src/dto/productdto';
import { FormatWidth } from '@angular/common';
import { StatisticDateRangeDTO } from 'src/dto/statisticdaterangedto';
import { IStatisticDTO } from 'src/dto/istatistic';

@Injectable({
  providedIn: 'root'
})
export class ProductService extends AbstractService<ProductDTO>{

  constructor(http: HttpClient) {
    super(http);
    this.type = 'micro2/product';
  }

  readfromorder(id: number): Observable<ProductDTO[]> {
    return this.http.get<any>(environment.APIEndpoint2 + this.type + '/orderdetail?id_order='+id)
  }

  getallshopproducts(id: number): Observable<ProductDTO[]> {
    return this.http.get<any>(environment.APIEndpoint2 + this.type + '/getallshopproducts?id_shop='+id)
  }

  filter(filter: string, id: number): Observable<ProductDTO[]> {
    return this.http.get<any>(environment.APIEndpoint2 + this.type + '/filter?filter=' + filter + '&id_shop=' + id)
  }

  getallbytype(type: string, productname: string, shop_id: number): Observable<ProductDTO[]> {
    return this.http.get<any>(environment.APIEndpoint2 + this.type + '/getallfromtype?type='+type+'&productname='+productname+'&shop_id='+shop_id)
  }

  getchosenimage(idProduct:number,imageindex:number): Observable<Blob>{
    return this.http.get(environment.APIEndpoint2+ this.type+'/getchosenimage?idProduct='+idProduct+'&imageindex='+imageindex, { responseType: 'blob' });
  }

  getLastInsertedProductFromShop(idShop:number): Observable<ProductDTO>{
    return this.http.get<any>(environment.APIEndpoint2+ this.type+'/lastproductfromshop?id_shop='+idShop);
  }

  insertProdImages(idProduct:number, images:File[]){
    const formdata:FormData=new FormData();
    for (let i = 0; i <images.length; i++) {
      const image = images[i];

      formdata.append('images', image, `prod`+idProduct+'image'+i);
    }
    return this.http.post(environment.APIEndpoint2 + this.type + '/insertprodimages?id=' + idProduct, formdata);
  }

  getstatisticfromrange(statisticDTO: StatisticDateRangeDTO): Observable<IStatisticDTO[]>{
    return this.http.post<any>(environment.APIEndpoint2 + this.type + '/getstatisticfromrange', statisticDTO)
  }

  getproductsfromorder(id_order: number): Observable<ProductDTO[]>{
    return this.http.get<any>(environment.APIEndpoint2 + this.type + '/orderdetail?id_order='+ id_order)
  }}
