import { Injectable } from '@angular/core';
import { PurchasedDTO } from 'src/dto/purchaseddto';
import { AbstractService } from './abstractservice';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class PurchasedService extends AbstractService<PurchasedDTO>{

  constructor(http: HttpClient) {
    super(http);
    this.type = 'micro2/purchased';
  }
}
