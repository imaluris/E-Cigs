import { Component, OnInit, OnChanges, SimpleChanges, EventEmitter } from '@angular/core';
import { AbstractControl, FormGroup } from '@angular/forms';
import { CustomerDataService } from 'src/service/customerdata.service';
import { CustomerDataDTO } from '../../../dto/customerdatadto';
import { DataService } from '../../../service/dataservice';
import { UserDTO } from 'src/dto/userdto';
import { Usertype } from 'src/dto/usertype';
import { FormControl, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog'

import { UserService } from 'src/service/user.service';
import {  Router } from '@angular/router';
import { DialogdeleteprofileUserComponent } from '../dialogdeleteprofile/dialogdeleteprofile.component';
import { DialogupdateprofileUserComponent } from '../dialogupdateprofileuser/dialogupdateprofileuser.component';
import { ImageService } from '../../../service/image.service';
import { ImageDTO } from 'src/dto/imagedto';
import { HttpClient } from '@angular/common/http';




@Component({
  selector: 'app-user-update-profile',
  templateUrl: './user-update-profile.component.html',
  styleUrls: ['./user-update-profile.component.css']
})
export class UserUpdateProfileComponent implements OnInit {
  url:string='/../assets/img-user-prova.png'
  updateform!: FormGroup;
  hide = true;
  hide2 = true;
  customerdata: CustomerDataDTO;
  user: UserDTO;
  file:File;


  constructor(
    private customerdataservice: CustomerDataService,
    private userservice:UserService,
    private dataservice: DataService,
    private dialog: MatDialog,
    private router:Router,
    private imageService:ImageService,
    private http:HttpClient,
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
    this.file=new File(["contenuto del file"], "nomefile.txt", { type: "text/plain" });
    this.initform();
  }


  readUserDetail(): void {
    const currentuser = localStorage.getItem('currentUser');
    if (currentuser != null) {
      this.user = JSON.parse(currentuser);
    }
    this.customerdataservice.readfromuser(this.user.id).subscribe((customerdata) => {
        if (customerdata != null){
          this.customerdata = customerdata;
          this.setImageUrl(customerdata.id);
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
            localStorage.setItem('currentUser',JSON.stringify(updatedcostumer.user)
            );
            if(this.file.name!=="nomefile.txt"){
              this.imageUpload(this.file)
            }else{
              this.updateSuccessDialog();
            }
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
  updateSuccessDialog() {
    this.dialog.open(DialogupdateprofileUserComponent, {
      width: '500px',height:'250px'
      });
  }
  confirmDeleteDialog() {
    this.dialog.open(DialogdeleteprofileUserComponent, {
      width: '500px',height:'250px'
    }).afterClosed().subscribe((confirm: boolean)=>{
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

  onFileSelected(event:any){
    const sizeLimit:number=10000000;//Todo 10 mb sono un po tantini

    const file: File = <File>event.target.files[0];
    if(file){
      if(file.size<sizeLimit){
        console.log("dimensione supportata")
        let reader=new FileReader();
        reader.readAsDataURL(file);
        reader.onload= (event) => {
          this.url=event.target?.result as string;
          this.file=file;
        };
      }else{
        console.log("dimensione non supportata")
      }
    }
  }

  imageUpload(file: File) {
    const imageName:string="profpic_cdId"+
    this.customerdata.id;
    const formData=new FormData();
    formData.append('image',file,imageName.replace(" ",""));
    this.customerdataservice.updateimage(this.customerdata.id,formData).subscribe(()=>{
      this.updateSuccessDialog();
      console.log("immagine inviata al back");
    })
  }
  setImageUrl(idCustomer:number){
    this.customerdataservice.getimage(idCustomer).subscribe((image)=>{
      let imageBlob:Blob=image;
      if(imageBlob!=null){
        console.log(imageBlob)
        this.url= URL.createObjectURL(imageBlob);
        console.log(this.url)
      }else{
        //immagine non presente
      }
    })
  }
}
