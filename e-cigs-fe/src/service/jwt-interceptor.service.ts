import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class JwtInterceptor implements HttpInterceptor {
  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // Recupera il token JWT dalla memoria locale o da un'altra fonte
    
    let jwtToken = localStorage.getItem("token");

    // Aggiunge l'intestazione di autorizzazione al token JWT
    if (request.url.includes('customer/insert')) {
      // Salta l'interceptor e passa alla richiesta successiva senza modificarla
      return next.handle(request);
      
    }
    if (request.url.includes('shop/insert')) {
      // Salta l'interceptor e passa alla richiesta successiva senza modificarla
      return next.handle(request);
    }
    if (request.url.includes('user/getlastuser')) {
      // Salta l'interceptor e passa alla richiesta successiva senza modificarla
      return next.handle(request);
    }
    if (request.url.includes('user/insert')) {
      // Salta l'interceptor e passa alla richiesta successiva senza modificarla
      return next.handle(request);
    }
    if (jwtToken) {
      request = request.clone({
        setHeaders: {
          Authorization: jwtToken
        }
        // body:{
        //   Authorization: jwtToken
        // }
      });
    }
    console.log("richiesta",request)
    // Procedi con la richiesta modificata
    return next.handle(request);
  }
}