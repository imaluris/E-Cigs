import { DatePipe } from '@angular/common';
import { Component,ViewChild,AfterViewInit, OnInit, Output, EventEmitter, Input } from '@angular/core';
import { Router } from '@angular/router';
import { OrdersDTO } from 'src/dto/ordersdto';
import { UserDTO } from 'src/dto/userdto';
import { OrdersService } from 'src/service/orders.service';
import {Sort, MatSort} from '@angular/material/sort';
import {MatTableDataSource, MatTableModule} from '@angular/material/table';
import { LiveAnnouncer } from '@angular/cdk/a11y';



@Component({
  selector: 'user-orders-list',
  templateUrl: './user-orders-list.component.html',
  styleUrls: ['./user-orders-list.component.css']
})

export class UserOrdersListComponent implements OnInit, AfterViewInit{
  user!: UserDTO;
  ordersList: OrdersDTO[] = [];
  displayedColumns: string[] = ['id', 'date', 'total'];
  dataSource!: MatTableDataSource<OrdersDTO>;


  constructor(private ordersservice: OrdersService, private router: Router, private datePipe: DatePipe, private _liveAnnouncer: LiveAnnouncer) {
  }

  ngOnInit() {
  }
  
  
  @ViewChild(MatSort) sort!: MatSort;

  ngAfterViewInit() {
    const currentuser = localStorage.getItem('currentUser')
    if(currentuser!=null)
      this.user = JSON.parse(currentuser);   

      this.ordersservice.readfromuser(this.user.id).subscribe((orders) => {
        if(orders!=null) {
          this.ordersList=orders;
          this.dataSource = new MatTableDataSource<OrdersDTO>(orders);
          this.dataSource.sort = this.sort;
        }
  });
  }

    announceSortChange(sortState: Sort) {
      if (sortState.direction) {
        this._liveAnnouncer.announce(`Sorted ${sortState.direction}ending`);
      } else {
        this._liveAnnouncer.announce('Sorting cleared');
      }
    }



  detail(id_order: number) {
    this.router.navigate(['user/user-dashboard/user-orders-detail', id_order]);
  }
  
}

