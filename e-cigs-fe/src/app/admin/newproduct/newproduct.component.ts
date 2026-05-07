import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ProductDTO } from '../../../dto/productdto';
import { ProductService } from 'src/service/product.service';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmAddDialogComponent } from './confirm-add-dialog/confirm-add-dialog.component';
import { ShopDTO } from 'src/dto/shopdto';
import { UserDTO } from 'src/dto/userdto';
import { ShopService } from 'src/service/shop.service';


@Component({
  selector: 'app-newproduct',
  templateUrl: './newproduct.component.html',
  styleUrls: ['./newproduct.component.css']
})
export class NewproductComponent implements OnInit{
  url:string="";
  productDTO: ProductDTO;
  userDTO: UserDTO;
  shopDTO: ShopDTO;
  productform!: FormGroup;
  file:File;

  constructor(private productservice: ProductService,private shopservice: ShopService, public dialog: MatDialog){
    this.productDTO=new ProductDTO(0,"","","",0,0,"");
    this.shopDTO=new ShopDTO(0,"","","","","","");
    this.userDTO=new UserDTO(0,"","",0);
    this.file=new File(["contenuto del file"], "nomefile.txt", { type: "text/plain" });
  }

  initForm(){
    this.productform=new FormGroup({
      productname: new FormControl('',[Validators.required]),
      description: new FormControl('',[Validators.required]),
      type: new FormControl('',[Validators.required]),
      price: new FormControl('',[Validators.required]),
      serial: new FormControl('',[Validators.required]),
      brand: new FormControl('',[Validators.required])
    })
  }

  ngOnInit(): void {
    this.initForm();
  }

  save(){
    this.productDTO.productname = this.productform.get("productname")?.value;
    this.productDTO.type = this.productform.get("type")?.value;
    this.productDTO.price = this.productform.get("price")?.value;
    this.productDTO.serial = this.productform.get("serial")?.value;
    this.productDTO.description = this.productform.get("description")?.value;
    this.productDTO.brand = this.productform.get("brand")?.value;

    this.addProduct();
  }

  openDialog(): void {
    this.dialog.open(ConfirmAddDialogComponent, {
    width: '450px',
    height:'250px',
  })
}

addProduct(){
  const currentuser = localStorage.getItem('currentUser')

  if(currentuser!=null){
    this.userDTO = JSON.parse(currentuser);
  }

  this.shopservice.readfromuser(this.userDTO.id).subscribe((shop)=>{
      if(shop != null){
        this.shopDTO = shop;
        this.productDTO.setShopDTO(this.shopDTO);
        this.productservice.insert(this.productDTO).subscribe((product) => {
          console.log(product)

          if(product != null){
            this.productDTO = product;
            if(this.file.name!=="nomefile.txt"){
              this.productservice.getLastInsertedProductFromShop(this.shopDTO.id).subscribe((product)=>{
                this.imageUpload(product.id,this.file)
              })
               /////---------------READ DEL PRODOTTO APPENA INSERITO PER ID SHOP
            }else{
              this.openDialog();
            }
          }
        });
      }
    });
  }

  imageUpload(productId:number,file: File) {
    this.productservice.insertProdImages(productId,[file]).subscribe(()=>{
      console.log("immagine inviata al back")
      this.openDialog();
    })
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
}

