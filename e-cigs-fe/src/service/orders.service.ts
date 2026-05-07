import { Injectable } from '@angular/core';
import { AbstractService } from './abstractservice';
import { OrdersDTO } from '../dto/ordersdto';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs/internal/Observable';
import { environment } from 'src/environments/environment';


@Injectable({
  providedIn: 'root'
})
export class OrdersService extends AbstractService<OrdersDTO>{

  constructor(http: HttpClient) {
    super(http);
    this.type = 'micro2/orders';
  }

  readfromuser(id: number): Observable<OrdersDTO[]> {
    return this.http.get<any>(environment.APIEndpoint2 + this.type + '/readfromuser?id_user='+id)
  }

  lastorder(): Observable<OrdersDTO> {
    return this.http.get<any>(environment.APIEndpoint2 + this.type + '/findlast')
  }
}
