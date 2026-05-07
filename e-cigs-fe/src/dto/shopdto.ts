import { UserDTO } from "./userdto";

export class ShopDTO{

  id: number;
  shopname: string;
  description:string;
  country:string;
  province:string;
  residency:string;
  address:string;
  user!:UserDTO;
  constructor(
    id: number,
    shopname: string,
    description: string,
    country: string,
    province: string,
    residency: string,
    address: string
) {
    this.id = id
    this.shopname = shopname
    this.description = description
    this.country = country
    this.province = province
    this.residency = residency
    this.address = address
  }

  setUserDTO(userDTO:UserDTO){
    this.user=userDTO
 }

}
