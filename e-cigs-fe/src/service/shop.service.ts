import { Observable } from 'rxjs';
import { environment } from './../environments/environment';
import { Injectable } from '@angular/core';
import { AbstractService } from './abstractservice';
import { HttpClient } from '@angular/common/http';
import { ShopDTO } from 'src/dto/shopdto';

@Injectable({
  providedIn: 'root'
})
export class ShopService extends AbstractService<ShopDTO>{

  constructor(http: HttpClient) {
    super(http);
    this.type = 'micro2/shop';
  }

  readfromuser(id: number): Observable<ShopDTO> {
    return this.http.get<any>(environment.APIEndpoint2 + this.type + '/readfromuser?id='+id)
  }
}
