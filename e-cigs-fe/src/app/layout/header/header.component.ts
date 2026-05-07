import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { CustomerDataDTO } from 'src/dto/customerdatadto';
import { UserDTO } from 'src/dto/userdto';
import { CustomerDataService } from 'src/service/customerdata.service';
import { Usertype } from '../../../dto/usertype';
import { SidenavService } from '../../../service/sidenav.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit{
  userDTO!: UserDTO;
  customerDTO: CustomerDataDTO;
  isAdmin: boolean=false;
  profileImageUrl:string="/../assets/img-user-prova.png";

  nameCustomer: string = "";
  surnameCustomer: string = "";


  constructor(private customerService: CustomerDataService, private router: Router, private sidenavservice: SidenavService){
    this.customerDTO = new CustomerDataDTO(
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
    this.customerDTO.setUserDTO(new UserDTO(0, '', '', Usertype.ADMIN))
  }

  ngOnInit(): void {
    const currentuser = localStorage.getItem('currentUser')
    if(currentuser!=null)
      this.userDTO = JSON.parse(currentuser);
      this.customerService.readfromuser(this.userDTO.id).subscribe((customer) =>{
        this.customerDTO = customer;
        if(this.userDTO.usertype.toString()=="ADMIN"){
          this.isAdmin = true;
          this.nameCustomer = this.customerDTO.name.charAt(0).toUpperCase();
          this.surnameCustomer = this.customerDTO.surname.charAt(0).toUpperCase();
        } else{
          this.isAdmin = false;
          this.setImageUrl(customer.id);
        }
      })
    }

    openSidenav() {
      this.sidenavservice.openSidenav();
    }

    logout(): void{
      localStorage.clear();
      this.router.navigate(['/']);
    }
    setImageUrl(idCustomer:number){
      this.customerService.getimage(idCustomer).subscribe((image)=>{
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
