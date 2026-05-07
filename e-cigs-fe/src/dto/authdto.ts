import { UserDTO } from "./userdto";

export class AuthDTO{
    userDTO!: UserDTO;
    token: string;
    
    constructor(token: string){
        this.token = token;
    }

    setUserDTO(user:UserDTO){
        this.userDTO=user;
    }
}