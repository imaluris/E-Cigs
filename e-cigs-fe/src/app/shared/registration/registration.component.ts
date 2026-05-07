import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import {MatDialog, MatDialogRef, MatDialogModule} from '@angular/material/dialog';
import { RegistrationSuccessDialogComponent } from '../registration-success-dialog/registration-success-dialog.component';
import { UserDTO } from 'src/dto/userdto';
import { CustomerDataDTO } from 'src/dto/customerdatadto';
import { ShopDTO } from 'src/dto/shopdto';
import { Usertype } from 'src/dto/usertype';
import { Service } from '../../../service/service';
import { UserService } from 'src/service/user.service';
import { CustomerDataService } from 'src/service/customerdata.service';
import { ShopService } from 'src/service/shop.service';
import { LayoutRoutingModule } from '../../layout/layout-routing.module';


@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.css']
})
export class RegistrationComponent implements OnInit{
  hide = true;
  hideconfirm = true;
  isAdmin: boolean=false;
  userDto!: UserDTO;
  customerDto!: CustomerDataDTO;
  shopDto!: ShopDTO;
  customerInserted!: CustomerDataDTO;

  email!: string;
  psw!: string;
  confirmpsw!: string;
  type!: string;
  usertype!: Usertype;

  surname!: string;
  name!: string;
  dateofbirth!: Date;
  gender!: string;
  country!: string;
  province!: string;
  residency!: string;
  address!: string;

  shopname!: string;
  description!: string;
  shopprovince!: string;
  shopresidency!: string;
  shopcountry!: string;
  shopaddress!: string;


  emailCtrlValue!: any;
  typeCtrlValue!: any;
  pswCtrlValue!: any;
  confirmpswCtrlValue!: any;
  nameCtrlValue!: any;
  surnameCtrlValue!: any;
  dateCtrlValue!: any;
  genderCtrlValue!: any;
  countryCtrlValue!: any;
  provinceCtrlValue!: any;
  residencyCtrlValue!: any;
  addressCtrlValue!: any;

  shopnameCtrlValue!: any;
  descriptionCtrlValue!: any;
  shopprovinceCtrlValue!: any;
  shopcountryCtrlValue!: any;
  shopresidencyCtrlValue!: any;
  shopaddressCtrlValue!: any;

  userFormGroup = new FormGroup(
    {
      emailCtrl: new FormControl('',[Validators.required]),
      typeCtrl: new FormControl('',[Validators.required]),
      pswCtrl: new FormControl('',[Validators.required, Validators.minLength(8)]),
      confirmpswCtrl: new FormControl('',[Validators.required]),
      isChecked: new FormControl('',[Validators.required]),
    },
    { validators: this.passwordMatchValidator }
    );

  customerFormGroup = this._formBuilder.group({
    surnameCtrl: ['', Validators.required],
    nameCtrl: ['', Validators.required],
    dateCtrl: ['', Validators.required],
    genderCtrl: ['', Validators.required],
    countryCtrl: ['', Validators.required],
    provinceCtrl: ['', Validators.required],
    residencyCtrl: ['', Validators.required],
    addressCtrl: ['', Validators.required],
  });

  shopFormGroup = this._formBuilder.group({
    shopnameCtrl: ['', Validators.required],
    descriptionCtrl: ['', Validators.required],
    provinceCtrl: ['', Validators.required],
    countryCtrl: ['', Validators.required],
    residencyCtrl: ['', Validators.required],
    addressCtrl: ['', Validators.required]
  });

  constructor(private _formBuilder: FormBuilder, public dialog: MatDialog, private userService: UserService, private customerService: CustomerDataService, private shopService: ShopService) {}

  ngOnInit(): void {

  }

  registerUser(): void{
    this.emailCtrlValue = this.userFormGroup.value.emailCtrl;
    if(this.emailCtrlValue !== null && this.emailCtrlValue !== undefined) {
      this.email = this.emailCtrlValue;
    }
    this.typeCtrlValue = this.userFormGroup.value.typeCtrl;
    if(this.typeCtrlValue !== null && this.typeCtrlValue !== undefined) {
      this.type = this.typeCtrlValue;
      if(this.type=="ADMIN"){
        this.isAdmin=true;
        this.usertype = Usertype.ADMIN;
      } else{
        this.usertype = Usertype.USER;
      }
    }
    this.pswCtrlValue = this.userFormGroup.value.pswCtrl;
    if(this.pswCtrlValue !== null && this.pswCtrlValue !== undefined) {
      this.psw = this.pswCtrlValue;
    }
    this.confirmpswCtrlValue = this.userFormGroup.value.confirmpswCtrl;
    if(this.confirmpswCtrlValue !== null && this.confirmpswCtrlValue !== undefined) {
      this.confirmpsw = this.confirmpswCtrlValue;
    }
  }

  registerCustomer(): void{
    this.surnameCtrlValue = this.customerFormGroup.value.surnameCtrl;
    if(this.surnameCtrlValue !== null && this.surnameCtrlValue !== undefined) {
      this.surname = this.surnameCtrlValue;
    }
    this.nameCtrlValue = this.customerFormGroup.value.nameCtrl;
    if(this.nameCtrlValue !== null && this.nameCtrlValue !== undefined) {
      this.name = this.nameCtrlValue;
    }
    this.dateCtrlValue = this.customerFormGroup.value.dateCtrl;
    if(this.dateCtrlValue !== null && this.dateCtrlValue !== undefined) {
      this.dateofbirth = this.dateCtrlValue;
    }
    this.genderCtrlValue = this.customerFormGroup.value.genderCtrl;
    if(this.genderCtrlValue !== null && this.genderCtrlValue !== undefined) {
      this.gender = this.genderCtrlValue;
    }

    this.countryCtrlValue = this.customerFormGroup.value.countryCtrl;
    if(this.countryCtrlValue !== null && this.countryCtrlValue !== undefined) {
      this.country = this.countryCtrlValue;
    }
    this.provinceCtrlValue = this.customerFormGroup.value.provinceCtrl;
    if(this.provinceCtrlValue !== null && this.provinceCtrlValue !== undefined) {
      this.province = this.provinceCtrlValue;
    }
    this.residencyCtrlValue = this.customerFormGroup.value.residencyCtrl;
    if(this.residencyCtrlValue !== null && this.residencyCtrlValue !== undefined) {
      this.residency = this.residencyCtrlValue;
    }
    this.addressCtrlValue = this.customerFormGroup.value.addressCtrl;
    if(this.addressCtrlValue !== null && this.addressCtrlValue !== undefined) {
      this.address = this.addressCtrlValue;
      if(this.type =="USER"){
        this.confirmRegisterUser()
        this.openDialog('0ms','0ms');
      }
    }
  }

  registerShop(): void{
    this.shopnameCtrlValue = this.shopFormGroup.value.shopnameCtrl;
    if(this.shopnameCtrlValue !== null && this.shopnameCtrlValue !== undefined) {
      this.shopname = this.shopnameCtrlValue;
    }
    this.descriptionCtrlValue = this.shopFormGroup.value.descriptionCtrl;
    if(this.descriptionCtrlValue !== null && this.descriptionCtrlValue !== undefined) {
      this.description = this.descriptionCtrlValue;
    }
    this.shopprovinceCtrlValue = this.shopFormGroup.value.provinceCtrl;
    if(this.shopprovinceCtrlValue !== null && this.shopprovinceCtrlValue !== undefined) {
      this.shopprovince = this.shopprovinceCtrlValue;
    }
    this.shopcountryCtrlValue = this.shopFormGroup.value.countryCtrl;
    if(this.shopcountryCtrlValue !== null && this.shopcountryCtrlValue !== undefined) {
      this.shopcountry = this.shopcountryCtrlValue;
    }
    this.shopresidencyCtrlValue = this.shopFormGroup.value.residencyCtrl;
    if(this.shopresidencyCtrlValue !== null && this.shopresidencyCtrlValue !== undefined) {
      this.shopresidency = this.shopresidencyCtrlValue;
    }
    this.shopaddressCtrlValue = this.shopFormGroup.value.addressCtrl;
    if(this.shopaddressCtrlValue !== null && this.shopaddressCtrlValue !== undefined) {
      this.shopaddress = this.shopaddressCtrlValue;
    }
    this.confirmRegisterAdmin()
    this.openDialog('0ms','0ms');
  }

  openDialog(enterAnimationDuration: string, exitAnimationDuration: string): void {
    this.dialog.open(RegistrationSuccessDialogComponent, {
      width: '500px',
      height:'300px',
      enterAnimationDuration,
      exitAnimationDuration,
    });
  }

  confirmRegisterUser(): void{
    if(this.userFormGroup.get("isChecked")?.value){
      this.userDto = new UserDTO(0,this.email,this.psw,this.usertype);
      this.customerDto = new CustomerDataDTO(0,this.name,this.surname,this.dateofbirth,this.gender,this.country,this.province,this.residency,this.address);
      this.customerDto.setUserDTO(this.userDto);
      this.customerDto.setCreationDate(this.getCurrentDate());
    this.customerService.insert(this.customerDto).subscribe((customer)=>{

      });
    }

  }

  getCurrentDate():Date{
    const currentDate = new Date();
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth() + 1; // I mesi vanno da 0 a 11, quindi aggiungiamo 1 per ottenere il mese corretto
    const day = currentDate.getDate();

    return new Date(`${year}-${month < 10 ? '0' + month : month}-${day < 10 ? '0' + day : day}`);
}
  confirmRegisterAdmin(): void{
      this.userDto = new UserDTO(0,this.email,this.psw,this.usertype);
      this.customerDto = new CustomerDataDTO(0,this.name,this.surname,this.dateofbirth,this.gender,this.country,this.province,this.residency,this.address);
      this.customerDto.setUserDTO(this.userDto);
      this.customerDto.setCreationDate(this.getCurrentDate());
      this.shopDto = new ShopDTO(0,this.shopname, this.description, this.country, this.province, this.residency, this.address);
      this.customerService.insert(this.customerDto).subscribe((customer)=>{

      if(customer.size != 0){
        this.userService.lastuser().subscribe((user)=>{
          if(user != null){
            this.shopDto.setUserDTO(user);
            this.shopService.insert(this.shopDto).subscribe((shop)=>{
              
            })
          }
        })
        }
      })
    
  }

  checkboxChanged(): void{

  }

  passwordMatchValidator(control: AbstractControl) {
    const password = control.get('pswCtrl')?.value;
    const confirmPassword = control.get('confirmpswCtrl')?.value;

    return password === confirmPassword ? null : { passwordsNotMatch: true };
  }


//MESSAGGI ERRORE PER CONFERMA PASSWORD


  getErrorMessagePassword() {
    if (this.userFormGroup.get('pswCtrl')!.hasError('required')) {
      return 'Inserisci una password';
    }
    return this.userFormGroup.get('pswCtrl')!.hasError('minlength')
      ? 'La password deve contenere 8 caratteri'
      : '';
  }

  getErrorMessageConfirmPassword() {
    if (this.userFormGroup.hasError('passwordsNotMatch')) {
      return 'le password non corrispondono';
    }
    return this.userFormGroup.get('pswCtrl')!.hasError('required')
      ? 'conferma password'
      : '';
  }

  onConfirmPasswordInput() {
    if (this.userFormGroup.hasError('passwordsNotMatch')) {
      this.userFormGroup
        .get('confirmpswCtrl')
        ?.setErrors([{ passwordsNotMatch: true }]);
    } else {
      this.userFormGroup.get('confirmpswCtrl')?.setErrors(null);
    }
  }
}

