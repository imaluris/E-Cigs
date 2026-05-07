import { ImageDTO } from './imagedto';
import { ShopDTO } from './shopdto';

export class ProductDTO {

    id: number;

    productname: string;

    description: string;

    type: string;

    price: number;

    serial: number;

    brand: string;

    shop!: ShopDTO;

    images!:ImageDTO[];



    constructor(id: number, productname: string, description: string, type: string, price: number, serial: number, brand: string) {
       this.id = id;
       this.productname = productname;
       this.description = description;
       this.type=type;
       this.price=price;
       this.serial=serial;
       this.brand=brand;

   }

   setShopDTO(shopDTO:ShopDTO){
    this.shop=shopDTO
 }
 setImages(images:ImageDTO[]){
  this.images=images;
}

 }
