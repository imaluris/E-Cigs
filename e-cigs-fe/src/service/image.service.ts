import { Injectable } from '@angular/core';
import { AbstractService } from './abstractservice';
import { HttpClient } from '@angular/common/http';
import { ImageDTO } from 'src/dto/imagedto';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs/internal/Observable';
@Injectable({
  providedIn: 'root'
})
export class ImageService extends AbstractService<ImageDTO>{
    constructor(http: HttpClient) {
      super(http);
      this.type = 'micro2/image';
    }

    insertImage(formData: FormData): Observable<any> {
      return this.http.post(environment.APIEndpoint2 + this.type + '/insertimage', formData);
    }

}
