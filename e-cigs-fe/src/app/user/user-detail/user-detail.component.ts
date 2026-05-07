import { Component, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';
import { CustomerDataDTO } from 'src/dto/customerdatadto';
import { UserDTO } from 'src/dto/userdto';
import { CustomerDataService } from 'src/service/customerdata.service';
import { DatePipe } from '@angular/common';
import { Usertype } from 'src/dto/usertype';

@Component({
  selector: 'user-detail',
  templateUrl: './user-detail.component.html',
  styleUrls: ['./user-detail.component.css']
})
export class UserDetailComponent implements OnInit{
  user!: UserDTO;
  customerData!: CustomerDataDTO;
  profileImageUrl:string="/../assets/img-user-prova.png";



  constructor(private customerservice: CustomerDataService, private router: Router, private datePipe: DatePipe) {
    this.customerData = new CustomerDataDTO(0,"","",new Date,"","","","","");
    this.user = new UserDTO(0,"","",Usertype.USER);
  }

  ngOnInit() {
    const currentuser = localStorage.getItem('currentUser')
    if(currentuser!=null)
      this.user = JSON.parse(currentuser);

      this.customerservice.readfromuser(this.user.id).subscribe((customer) => {
        if(customer!=null){
          this.customerData=customer;
          this.setImageUrl(customer.id)
        }

  });
  }
  setImageUrl(idCustomer:number){
    this.customerservice.getimage(idCustomer).subscribe((image)=>{
      let imageBlob:Blob=image;
      if(imageBlob!=null){
        console.log(imageBlob)
        this.profileImageUrl= URL.createObjectURL(imageBlob);
      }else{
        //immagine non presente
      }
    })
  }
}
