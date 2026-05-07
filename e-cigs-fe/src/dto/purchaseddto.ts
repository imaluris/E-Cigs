import { OrdersDTO } from "./ordersdto";
import { ProductDTO } from "./productdto";

export class PurchasedDTO {

   id: number;

   orders!: OrdersDTO;

   product!: ProductDTO;

   constructor(id: number) {
    this.id = id;
  }

  setOrdersDTO(ordersDTO:OrdersDTO){
    this.orders=ordersDTO
 }

 setProductDTO(productDTO:ProductDTO){
    this.product=productDTO
 }
}
