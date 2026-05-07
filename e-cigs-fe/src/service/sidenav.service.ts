import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SidenavService {
  private openSidenavSubject: Subject<void> = new Subject<void>();

  openSidenav() {
    this.openSidenavSubject.next();
  }

  get openSidenav$() {
    return this.openSidenavSubject.asObservable();
  }
}
