import { UserDTO } from './userdto';
import { ImageDTO } from './imagedto';
export class CustomerDataDTO {

    id: number;

    name: string;

    surname: string;

    dateofbirth: Date;

    gender: string;

    country: string;

    province: string;

    residency: string;

    address: string;

    creationdate!:Date;

    user!: UserDTO;


    constructor(id: number, name: string, surname: string, dateofbirth: Date, gender: string, country: string, province: string, residency: string, address: string) {
       this.id=id;
       this.name = name;
       this.surname = surname;
       this.dateofbirth=dateofbirth;
       this.gender=gender;
       this.country=country;
       this.province=province;
       this.residency=residency;
       this.address=address;
   }

   setUserDTO(userDTO:UserDTO){
      this.user=userDTO;
   }
   
   setCreationDate(creationdate:Date){
    this.creationdate=creationdate;
  }

 }
