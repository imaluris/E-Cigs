import { ShopDTO } from "./shopdto";
import { UserDTO } from "./userdto";

export class OrdersDTO{

id: number;

orderdate: Date;

total: number;

shop!: ShopDTO;

user!: UserDTO;



constructor(id: number,orderdate: Date, total: number) {
    this.id = id;
    this.orderdate = orderdate;
    this.total = total;

}

setUserDTO(userDTO:UserDTO){
    this.user=userDTO
 }

 setShopDTO(shopDTO:ShopDTO){
    this.shop=shopDTO
 }
}