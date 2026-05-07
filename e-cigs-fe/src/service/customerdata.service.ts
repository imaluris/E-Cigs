import { Observable } from 'rxjs';
import { environment } from './../environments/environment';
import { CustomerDataDTO } from '../dto/customerdatadto';
import { Injectable } from '@angular/core';
import { AbstractService } from './abstractservice';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CustomerDataService extends AbstractService<CustomerDataDTO>{

  constructor(http: HttpClient) {
    super(http);
    this.type = 'micro2/customer';
  }

  readfromuser(id: number): Observable<CustomerDataDTO> {
    return this.http.get<any>(environment.APIEndpoint2 + this.type + '/readfromuser?id='+id)
  }

  getallnotnull(): Observable<CustomerDataDTO>{
    return this.http.get<CustomerDataDTO>(environment.APIEndpoint2 + this.type + '/getallnotnull');
  }

  updateimage(idCustomer: number,formData:FormData): Observable<any> {
    return this.http.post(environment.APIEndpoint2 + this.type + '/updateimage?id=' + idCustomer, formData);
  }

  getimage(idCustomer:number): Observable<Blob>{
    return this.http.get(environment.APIEndpoint2+ this.type+'/getimage?id='+idCustomer, { responseType: 'blob' });
  }
}
