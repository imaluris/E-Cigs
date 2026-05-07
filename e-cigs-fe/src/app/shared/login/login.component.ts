import { Component, OnInit, AfterViewChecked } from '@angular/core';
import { LoginDTO } from 'src/dto/logindto';
import { UserService } from 'src/service/user.service';
import { Router } from '@angular/router';
import {FormControl, Validators} from '@angular/forms';
import { AuthService } from 'src/service/auth.service';
import { UserDTO } from 'src/dto/userdto';
import { HttpHeaders } from '@angular/common/http';
import { Usertype } from 'src/dto/usertype';




@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit, AfterViewChecked {
  hide = true;

  loginDTO!: LoginDTO;
  user: UserDTO




  constructor(private service: UserService, private router: Router, private authService: AuthService) { 
    this.user = new UserDTO(0,"","",Usertype.USER);
  }

  disableSelect = new FormControl(false);

  username = new FormControl('', [Validators.required, Validators.email]);
  getErrorMessageEmail() {
    if (this.username.hasError('required')) {
      return "Inserisci un e-mail valida";
    }

    return this.username.hasError('email') ? "E-mail non valida" : '';
  }

  password = new FormControl('', [Validators.required, Validators.minLength(8)]);
  getErrorMessagePassword() {
    if (this.password.hasError('required')) {
      return 'Inserisci una password';
    }

    return this.password.hasError('minlength') ? 'La password deve contenere 8 caratteri' : '';
  }

  ngAfterViewChecked(): void {

  }

  ngOnInit() {
  }

  login(): void {

    if(this.username.status==="VALID" && this.password.status==="VALID"){

      this.loginDTO = new LoginDTO(this.username.value!, this.password.value!);
      localStorage.clear();
      this.authService.loginJWT(this.loginDTO).subscribe((response) => {

        if (response.userDTO != null) {
          localStorage.setItem('token', response.token);
        
          this.user = response.userDTO;
          console.log(response.userDTO);
          console.log(this.user);
          localStorage.setItem('currentUser', JSON.stringify(response.userDTO));
          
          switch (this.user.usertype.toString()) {
            case 'ADMIN': {
              this.router.navigate(['admin/profile']);
              break;
            }
            case 'USER': {
              this.router.navigate(['user/user-shops-list']);
              break;
            }
            default:
              this.router.navigate(['/login']);
          }
        }
        });
      
      }
    }
  }


