import {Usertype} from './usertype';

/**
 * Classe DTO di User. DEVE essere uguale (stesso nome classe, stessi attributi e stessi nomi) a
 * quello nel backend.
 *
 * @see Usertype
 *
 * @author Vittorio Valent
 */
export class UserDTO {

   id: number;

   username: string;

   password: string;

   usertype: Usertype;

   constructor(id: number,username: string, password: string, usertype: Usertype) {
    this.id = id;
    this.username = username;
    this.password = password;
    this.usertype = usertype;
  }

  setusername(username:string){
    this.username=username
  }
  setpassword(password:string){
    this.password=password
  }


}
