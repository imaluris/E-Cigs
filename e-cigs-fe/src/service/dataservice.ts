import { Injectable } from '@angular/core';
import { ProductDTO } from '../dto/productdto';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  datamap= new Map();
  ProductList: ProductDTO[] = [];

  destroy(){
    this.datamap.clear()
  }
}
