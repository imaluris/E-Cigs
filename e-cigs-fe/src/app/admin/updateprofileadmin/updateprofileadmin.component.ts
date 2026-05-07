import { Component, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { AbstractControl, FormGroup } from '@angular/forms';
import { CustomerDataService } from 'src/service/customerdata.service';
import { CustomerDataDTO } from '../../../dto/customerdatadto';
import { DataService } from '../../../service/dataservice';
import { UserDTO } from 'src/dto/userdto';
import { Usertype } from 'src/dto/usertype';
import { FormControl, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog'

import { UserService } from 'src/service/user.service';
import { Router } from '@angular/router';
import { DialogupdateprofileComponent } from '../dialogs/dialogupdateprofile/dialogupdateprofile.component';
import { DialogdeleteprofileComponent } from '../dialogs/dialogdeleteprofileadmin/dialogdeleteprofileadmin.component';



@Component({
  selector: 'app-updateprofileadmin',
  templateUrl: './updateprofileadmin.component.html',
  styleUrls: ['./updateprofileadmin.component.css'],
})
export class UpdateProfileAdminComponent implements OnInit {
  updateform!: FormGroup;
  hide = true;
  hide2 = true;
  customerdata: CustomerDataDTO;
  user: UserDTO;

  constructor(
    private customerdataservice: CustomerDataService,
    private userservice:UserService,
    private dataservice: DataService,
    public dialog: MatDialog,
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
    this.initform()
  }


  readUserDetail(): void {
    const currentuser = localStorage.getItem('currentUser');
    if (currentuser != null) {
      this.user = JSON.parse(currentuser);
    }
    this.customerdataservice.readfromuser(this.user.id).subscribe((customerdata) => {
        if (customerdata != null){
          this.customerdata = customerdata;
          this.initform();
        }
    });
  }

  ngOnInit(): void {
    if (this.dataservice.datamap.size > 0) {//se dati passati localmente sono presenti
      this.customerdata = this.dataservice.datamap.get('customerdata');
      this.user = this.customerdata.user;
      this.dataservice.destroy();
      this.initform();
    }else{//prendi da remoto
      this.readUserDetail();
    }
  }

   initform() {

    this.updateform = new FormGroup(
      {
        name: new FormControl(this.customerdata.name, [Validators.required]),
        surname: new FormControl(this.customerdata.surname, [
          Validators.required,
        ]),
        gender: new FormControl(this.customerdata.gender, [
          Validators.required,
        ]),
        email: new FormControl(this.customerdata.user.username, [
          Validators.required,
        ]),
        dateofbirth: new FormControl(this.customerdata.dateofbirth, [
          Validators.required,
        ]),
        country: new FormControl(this.customerdata.country, [
          Validators.required,
        ]),
        province: new FormControl(this.customerdata.province, [
          Validators.required,
        ]),
        residency: new FormControl(this.customerdata.residency, [
          Validators.required,
        ]),
        address: new FormControl(this.customerdata.address, [
          Validators.required,
        ]),
        password: new FormControl(this.customerdata.user.password, [
          Validators.required,
          Validators.minLength(8),
        ]),
        confirmpassword: new FormControl(this.customerdata.user.password, [
          Validators.required,
        ]),
      },
      { validators: this.passwordMatchValidator }
    );

  }

  getErrorMessagePassword() {
    if (this.updateform.get('password')!.hasError('required')) {
      return 'Inserisci una password';
    }
    return this.updateform.get('password')!.hasError('minlength')
      ? 'La password deve contenere 8 caratteri'
      : '';
  }
  getErrorMessageConfirmPassword() {
    if (this.updateform.hasError('passwordsNotMatch')) {
      return 'le password non corrispondono';
    }
    return this.updateform.get('password')!.hasError('required')
      ? 'conferma password'
      : '';
  }

  save() {
    this.customerdata.name=this.updateform.get('name')?.value;
    this.customerdata.surname=this.updateform.get('surname')?.value;
    this.customerdata.address=this.updateform.get('address')?.value;
    this.customerdata.country=this.updateform.get('country')?.value;
    this.customerdata.dateofbirth=this.updateform.get('dateofbirth')?.value;
    this.customerdata.gender=this.updateform.get('gender')?.value;
    this.customerdata.province=this.updateform.get('province')?.value;
    this.customerdata.residency=this.updateform.get('residency')?.value;
    this.customerdata.user.username=this.updateform.get('email')?.value;
    this.customerdata.user.password=this.updateform.get('password')?.value;
      this.customerdataservice
        .update(this.customerdata)
        .subscribe((updatedcostumer) => {
            this.customerdata = updatedcostumer;
            this.updatedDialog();
            console.log("aggiornato"+updatedcostumer)
            localStorage.setItem('currentUser',JSON.stringify(updatedcostumer.user)
            );
        });
  }
  onConfirmPasswordInput() {
    if (this.updateform.hasError('passwordsNotMatch')) {
      this.updateform
        .get('confirmpassword')
        ?.setErrors([{ passwordsNotMatch: true }]);
    } else {
      this.updateform.get('confirmpassword')?.setErrors(null);
    }
  }

  passwordMatchValidator(control: AbstractControl) {
    const password = control.get('password')?.value;
    const confirmPassword = control.get('confirmpassword')?.value;

    return password === confirmPassword ? null : { passwordsNotMatch: true };
  }

  updatedDialog() {
    this.dialog.open(DialogupdateprofileComponent, {
      width: '500px',height:'250px'
    });
  }
  confirmDeleteDialog() {
    this.dialog.open(DialogdeleteprofileComponent, {
      width: '500px',height:'250px'
    }).afterClosed().subscribe((confirm)=>{
      if(confirm===true){
        this.delete();
      }
    })
  }
  delete() {
    this.userservice.delete(this.user.id).subscribe(() => {
      this.router.navigate(['/login']);
      localStorage.setItem('currentUser',"")
    });

  }
}
