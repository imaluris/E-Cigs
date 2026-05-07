import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { LoginDTO } from 'src/dto/logindto';
import { UserDTO } from 'src/dto/userdto';
import { environment } from './../environments/environment';
import { AbstractService } from './abstractservice';
import { tap } from 'rxjs/operators';
import { AuthDTO } from 'src/dto/authdto';


@Injectable({
  providedIn: 'root'
})
export class AuthService{

  constructor(private http: HttpClient) {

  }

  loginJWT(loginDTO: LoginDTO): Observable<AuthDTO> {
    const url = environment.APIEndpoint3 + "micro1/user/login2";
    return this.http.post<AuthDTO>(url, loginDTO)
  }
}

