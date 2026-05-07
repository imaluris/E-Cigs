import { Service } from './service';
import { Observable } from 'rxjs'
;
import { HttpClient } from '@angular/common/http';
import { environment } from './../environments/environment';

/**
 * Service astratto, implementa tutti i metodi CRUD inviando request al server di SpringBoot.
 * @param port il port del backend
 * @param type la mappatura del controller di ciascuna entità.
 *
 * @see Service
 *
 * @author Vittorio Valent
 */
export abstract class AbstractService<DTO> implements Service<DTO> {

    type!: string;
    port: string = '8080';

    constructor(protected http: HttpClient) {
    }

    getAll(): Observable<DTO[]> {
        return this.http.get<DTO[]>(environment.APIEndpoint2 + this.type + '/getall');
    }

    read(id: number): Observable<DTO> {
        return this.http.get<DTO>(environment.APIEndpoint2 + this.type + '/read?id=' + id);
    }

    delete(id: number): Observable<any> {
        return this.http.delete(environment.APIEndpoint2 + this.type + '/delete?id=' + id);
    }

    insert(dto: DTO): Observable<any> {
        console.log("stampa nell'insert",dto)
        return this.http.post(environment.APIEndpoint2 + this.type + '/insert', dto);
    }

    update(dto: DTO): Observable<DTO> {
        return this.http.put<DTO>(environment.APIEndpoint2 + this.type + '/update', dto);
    }

}
