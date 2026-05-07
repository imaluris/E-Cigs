import { Component } from '@angular/core';
import { CustomerDataDTO } from 'src/dto/customerdatadto';
import { UserDTO } from 'src/dto/userdto';
import { Usertype } from 'src/dto/usertype';
import { CustomerDataService } from 'src/service/customerdata.service';
import { ActivatedRoute, ActivatedRouteSnapshot, Router } from '@angular/router';
import { DialogdeleteuserprofileComponent } from '../../dialogs/dialogdeleteuserprofile/dialogdeleteuserprofile.component';
import { DialogprofiledeletedsuccessComponent } from '../../dialogs/dialogprofiledeletedsuccess/dialogprofiledeletedsuccess.component';
import { UserService } from 'src/service/user.service';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-userdetailadmin',
  templateUrl: './userdetailadmin.component.html',
  styleUrls: ['./userdetailadmin.component.css']
})
export class UserdetailadminComponent {
  customerdata!: CustomerDataDTO;
  user!: UserDTO;
  constructor(
    private customerDataService: CustomerDataService,
    private route: ActivatedRoute,
    private userservice:UserService,
    private dialog:MatDialog,
    private router:Router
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
    this.customerdata.setUserDTO(this.user)
    this.retrieveCustomerID();
  }

   retrieveCustomerID():void {
    const snapshot: ActivatedRouteSnapshot = this.route.snapshot;
    const id: string | null = snapshot.paramMap.get('id_user');
    if (id !== null){
      this.readUserDetail(parseInt(id))
    }
    else{
      //ritorna alla lista utenti
    }
  }

  ngOnInit(): void {
  }
  readUserDetail(id:number): void {
    this.customerDataService
      .read(id)
      .subscribe((customerdata) => {
        if (customerdata != null)
        this.customerdata = customerdata;
      });
  }
  deleteDialog(id_user:number){
    this.dialog.open(DialogdeleteuserprofileComponent, {
      width: '500px',height:'250px'
    }).afterClosed().subscribe((confirm)=>{
      if(confirm===true){
        this.delete(id_user);
      }
    })
  }
  delete(id:number) {
    this.userservice.delete(id).subscribe(() =>{
      this.dialog.open(DialogprofiledeletedsuccessComponent,
        {width:'500px',height:'250px'})
        this.router.navigate(['admin/users'])
    })
  }
}
