import { Component, OnInit,AfterViewInit,OnChanges, SimpleChanges } from '@angular/core';
import { CustomerDataDTO } from 'src/dto/customerdatadto';
import { CustomerDataService } from 'src/service/customerdata.service';
import { UserDTO } from '../../../dto/userdto';
import { Usertype } from 'src/dto/usertype';
import { ShopService } from '../../../service/shop.service';
import { ShopDTO } from '../../../dto/shopdto';
import { Router } from '@angular/router';
import { DataService } from 'src/service/dataservice';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css'],
})
export class ProfileComponent implements OnInit, OnChanges {
  customerdata!: CustomerDataDTO;
  user!: UserDTO;
  shop!: ShopDTO;

  constructor(
    private customerDataService: CustomerDataService,
    private shopService: ShopService,
    private router:Router,
    private dataservice:DataService
  ) {
    this.customerdata = new CustomerDataDTO(
      0,
      '',
      '',
      new Date(),
      '',
      '',
      '',
      '',
      ''
    );
    this.user = new UserDTO(0, '', '', Usertype.ADMIN);
    this.shop = new ShopDTO(0, '', '', '', '', '', '');
  }
  ngOnChanges(changes: SimpleChanges): void {
    console.log(changes)
    this.readUserDetail();
    this.readShopDetail();
  }
  ngOnInit(): void {
    this.readUserDetail();
    this.readShopDetail();
  }


  readUserDetail(): void {
    const currentuser = localStorage.getItem('currentUser');
    if (currentuser != null) {
      this.user = JSON.parse(currentuser);
    }
    this.customerDataService
      .readfromuser(this.user.id)
      .subscribe((customerdata) => {
        if (customerdata != null) this.customerdata = customerdata;
      });
  }
  readShopDetail(): void {
    const currentuser = localStorage.getItem('currentUser');
    if (currentuser != null) {
      this.user = JSON.parse(currentuser);
    }
    this.shopService.readfromuser(this.user.id).subscribe((shop) => {
      if (shop != null) this.shop = shop;
    });
  }

  toUpdateProfile(){
    this.dataservice.datamap.set("customerdata",this.customerdata);
    this.router.navigate(["admin/updateprofile"])
  }
  toUpdateShop(){
    this.router.navigate(["admin/updateshop"])
  }

}
