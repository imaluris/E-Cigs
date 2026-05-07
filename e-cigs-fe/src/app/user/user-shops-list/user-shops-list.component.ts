import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { ShopDTO } from '../../../dto/shopdto';
import { MatTableDataSource } from '@angular/material/table';
import { ShopService } from 'src/service/shop.service';
import { Router } from '@angular/router';
import { DatePipe } from '@angular/common';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import { MatSort, Sort } from '@angular/material/sort';
import { UserDTO } from 'src/dto/userdto';

@Component({
  selector: 'user-shops-list',
  templateUrl: './user-shops-list.component.html',
  styleUrls: ['./user-shops-list.component.css']
})
export class UserShopsListComponent implements OnInit, AfterViewInit{
  user!: UserDTO;
  shopList: ShopDTO[] = [];
  displayedColumns: string[] = ['shopname', 'address', 'country'];
  dataSource!: MatTableDataSource<ShopDTO>;


  constructor(private shopservice: ShopService, private router: Router, private datePipe: DatePipe, private _liveAnnouncer: LiveAnnouncer) {
  }

  ngOnInit() {
  }
  
  
  @ViewChild(MatSort) sort!: MatSort;

  ngAfterViewInit() {
    const currentuser = localStorage.getItem('currentUser')
    if(currentuser!=null)
      this.user = JSON.parse(currentuser);   

      this.shopservice.getAll().subscribe((shops) => {
        if(shops!=null) {
          this.shopList=shops;
          this.dataSource = new MatTableDataSource<ShopDTO>(shops);
          this.dataSource.sort = this.sort;
          console.log(this.shopList)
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



  openShop(id_shop: number) {
    this.router.navigate(['user/user-product-list', id_shop]);
  }
}
