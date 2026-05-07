import { Component, EventEmitter, Output } from '@angular/core';
import { ProductDTO } from 'src/dto/productdto';

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.css']
})
export class UserDashboardComponent {

  mostralist: boolean = true;
  mostradetail: boolean = false;
  idorder:number=0;

  mostraLista(){
    this.mostralist = true;
    this.mostradetail = false;
  }

  mostraDetail(event:{id_order:number}){
    this.mostralist = false;
    this.mostradetail = true;
    this.idorder = event.id_order;

  }

}
