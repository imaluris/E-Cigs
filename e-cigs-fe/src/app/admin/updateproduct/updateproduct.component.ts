import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, ActivatedRouteSnapshot, Router } from '@angular/router';
import { ProductDTO } from 'src/dto/productdto';
import { ProductService } from 'src/service/product.service';
import { ConfirmUpdateDialogComponent } from './confirm-update-dialog/confirm-update-dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { DialogdeleteproductsuccessComponent } from '../dialogs/dialogdeleteproductsuccess/dialogdeleteproductsuccess.component';
import { ConfirmDeleteDialogComponent } from '../products/confirm-delete-dialog/confirm-delete-dialog.component';
import { DialogdeleteproductComponent } from '../dialogs/dialogdeleteproduct/dialogdeleteproduct.component';

@Component({
  selector: 'update-product',
  templateUrl: './updateproduct.component.html',
  styleUrls: ['./updateproduct.component.css']
})
export class UpdateproductComponent implements OnInit{
  urls:string[]=[
    "/../assets/sigaretta1.jpg",
    "",
    "",
    "",
    ""
  ];
  imagenames:string[]=[
    "",
    "",
    "",
    "",
    ""
  ];
  imagesizes:number[]=[
    0,
    0,
    0,
    0,
    0
  ];
  productDTO: ProductDTO;
  productform!: FormGroup;
  id_product: any;
  files:File[];

  constructor(private productservice: ProductService, private router: Router,private route: ActivatedRoute, private dialog: MatDialog){
    this.productDTO=new ProductDTO(0,"","","",0,0,"");
    this.initForm();
    this.files=[];
  }

  initForm(){
    this.productform=new FormGroup({
      productname: new FormControl(this.productDTO.productname,[Validators.required]),
      description: new FormControl(this.productDTO.description,[Validators.required]),
      type: new FormControl(this.productDTO.type,[Validators.required]),
      price: new FormControl(this.productDTO.price,[Validators.required]),
      serial: new FormControl(this.productDTO.serial,[Validators.required]),
      brand: new FormControl(this.productDTO.brand,[Validators.required])
    })
  }

  ngOnInit(): void {
    const snapshot: ActivatedRouteSnapshot = this.route.snapshot;
    this.id_product = snapshot.paramMap.get('id_product');
    this.readProduct();
  }

  readProduct(){
    this.productservice.read(this.id_product).subscribe((product) =>{
      if(product!=null){
        this.productDTO = product;
        this.initForm();
        this.setImageUrls(product.id);
      }
    });
  }

  save(){
    this.productDTO.productname = this.productform.get("productname")?.value;
    this.productDTO.type = this.productform.get("type")?.value;
    this.productDTO.price = this.productform.get("price")?.value;
    this.productDTO.serial = this.productform.get("serial")?.value;
    this.productDTO.description = this.productform.get("description")?.value;
    this.productDTO.brand = this.productform.get("brand")?.value;
    this.productservice.update(this.productDTO).subscribe((product) => {
      if(product != null){
        this.productDTO = product;
        this.saveProductImages(product.id,this.files);
      }
    });

  }

  openConfirmUpdateDialog(): void {
      this.dialog.open(ConfirmUpdateDialogComponent, {
      width: '450px',
      height:'250px',
    })
  }
  openDeleteSuccessDialog(): void {
    this.dialog.open(DialogdeleteproductsuccessComponent, {
    width: '450px',
    height:'250px',
  })
}

  openConfirmDeleteDialog(): void {
    this.dialog.open(DialogdeleteproductComponent,{
      width:'450px',
      height:'250px'
    }).afterClosed().subscribe((deletebutton)=>{
      if(deletebutton === true){
        this.deleteProduct();
      }else{

      }
    })
  }

  //reperite dal backend le immagini e chiamato il metodo per settare la preview
  setImageUrls(idProduct:number){
    console.log(this.files.length)
    for(let i=0;i<this.productDTO.images.length;i++){
      this.productservice.getchosenimage(idProduct,i).subscribe((image)=>{
        if(image!==null){
          this.imagenames[i]=this.productDTO.images[i].name;
          this.setImagePreview(null,image,i);
        }
      })
    }
  }
  //selezionato il file viene effettuato il controllo dimensione e settata la preview
  onFileSelected(event:any, index:number){
    const sizeLimit:number=10000000;//Todo 10 mb sono un po tantini
    const file: File = <File>event.target.files[0];
    if(file){
      if(file.size<sizeLimit){
        console.log("dimensione supportata")
        this.setImagePreview(file,null,index);
      }else{
        console.log("dimensione non supportata")
      }
    }
  }
  //viene settata la preview o alla lettura dal service(tipo blob) o al caricamento delle immagini(tipo file)
  setImagePreview(file:File| null, blob:Blob | null,index:number){
    console.log(this.files.length)
    if(file!==null&&blob===null){
      let reader=new FileReader();
      reader.readAsDataURL(file);
      reader.onload= (event) => {
        this.imagenames[index]=file.name;
        this.imagesizes[index]=file.size;
        console.log(this.files.length+"prima del push")
        this.files.push(file);
        console.log(this.files.length+"dopo del push")
        this.urls[index]=event.target?.result as string;
      };
    }else if(file===null&&blob!==null){
      this.files.push(new File([blob],"name"))
      this.urls[index]=URL.createObjectURL(blob);
    }
    console.log(this.files.length+"a")
  }



  //rimozione immagine
  removeImage(index:number){
    this.imagenames[index]='';
    this.imagesizes[index]=0;
    this.urls[index]='';
    this.files.splice(index,1);
  }
  //chiamata al service
  saveProductImages(productId:number,files: File[]){
      this.productservice.insertProdImages(productId,files).subscribe(()=>{
        this.openConfirmUpdateDialog();
    })
  }
  deleteProduct(){
    let files:File[]=[];
    this.productservice.insertProdImages(this.productDTO.id,files).subscribe(()=>{
      this.productservice.delete(this.productDTO.id).subscribe(()=>{
        this.openDeleteSuccessDialog();
      })
    });

  }


}
