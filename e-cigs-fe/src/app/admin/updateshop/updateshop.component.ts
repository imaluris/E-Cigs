import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { ShopDTO } from 'src/dto/shopdto';
import { ShopService } from '../../../service/shop.service';
import { DataService } from '../../../service/dataservice';
import { UserDTO } from 'src/dto/userdto';
import { MatDialog } from '@angular/material/dialog';
import { DialogshopupdatedComponent } from '../dialogs/dialogshopupdated/dialogshopupdated.component';

@Component({
  selector: 'app-updateshop',
  templateUrl: './updateshop.component.html',
  styleUrls: ['./updateshop.component.css']
})
export class UpdateshopComponent implements OnInit{
  shopdto:ShopDTO
  shopform!:FormGroup
  user!:UserDTO
  constructor(private shopservice:ShopService,private dataservice:DataService, private dialog:MatDialog){
    this.shopdto=new ShopDTO(0,"","","","","","");
    this.initform()
  }
  initform(){
    this.shopform=new FormGroup({
      shopname: new FormControl(this.shopdto.shopname, [Validators.required]),
      description:new FormControl(this.shopdto.description,[Validators.required]),
      country:new FormControl(this.shopdto.country,[Validators.required]),
      province:new FormControl(this.shopdto.province,[Validators.required]),
      residency:new FormControl(this.shopdto.residency,[Validators.required]),
      address:new FormControl(this.shopdto.address,[Validators.required])
    })
  }
  ngOnInit(): void {
    const currentuser = localStorage.getItem('currentUser');
    if (currentuser != null) {
      this.user = JSON.parse(currentuser);
    }
    if (this.dataservice.datamap.size > 0) {//se dati passati localmente sono presenti
      this.shopdto=this.dataservice.datamap.get("shopdto");
      this.dataservice.destroy()
      this.initform()
    }else{//dati presi da remoto
      this.readShopDetail()
    }
  }
  save(){
    this.shopdto.shopname=this.shopform.get("shopname")?.value;
    this.shopdto.description=this.shopform.get("description")?.value;
    console.log(this.shopform.get("description")?.value)
    this.shopdto.country=this.shopform.get("country")?.value;
    this.shopdto.province=this.shopform.get("province")?.value;
    this.shopdto.residency=this.shopform.get("residency")?.value;
    this.shopdto.address=this.shopform.get("address")?.value;
    this.shopservice.update(this.shopdto).subscribe((shopdata) => {
      if (shopdata != null){
        this.shopdto = shopdata;
        this.updateSuccessDialog();
      }
  });
  }
  readShopDetail(){
    this.shopservice.readfromuser(this.user.id).subscribe((shopdata) => {
        if (shopdata != null){
          this.shopdto = shopdata;
          this.initform();
        }
    });
  }
  updateSuccessDialog() {
    this.dialog.open(DialogshopupdatedComponent, {
      width: '500px',height:'250px'
      });
  }
}
