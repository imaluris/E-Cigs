import { DatePipe } from '@angular/common';
import { AfterViewInit, Component, OnInit, OnChanges, SimpleChanges, AfterContentChecked, AfterContentInit, AfterViewChecked } from '@angular/core';
import { ActivatedRoute, ActivatedRouteSnapshot, Router } from '@angular/router';
import { ProductService } from 'src/service/product.service';
import { ProductDTO } from '../../../dto/productdto';
import { Location } from '@angular/common';
import { UserDTO } from 'src/dto/userdto';
import { Usertype } from 'src/dto/usertype';

@Component({
  selector: 'app-admin-product-detail',
  templateUrl: './admin-product-detail.component.html',
  styleUrls: ['./admin-product-detail.component.css']
})
export class AdminProductDetailComponent {
  id_product: any;
  type:string = "";
  productDTO: ProductDTO;
  productCart: ProductDTO;
  productList: ProductDTO[] = [];
  userDTO: UserDTO;
  isadmin: boolean = false;
  cartList: ProductDTO[] = [];
  urls:string[]=[
    "/../assets/sigaretta1.jpg",
    "/../assets/sigaretta1.jpg",
    "/../assets/sigaretta1.jpg",
    "/../assets/sigaretta1.jpg",
    "/../assets/sigaretta1.jpg"
  ];

  constructor(private productservice: ProductService, private router: Router, private datePipe: DatePipe,private route: ActivatedRoute,private location: Location){
    this.productDTO = new  ProductDTO(0,"","","",0,0,"");
    this.userDTO = new UserDTO(0,"","",0);
    this.cartList = [];
    this.productCart = new ProductDTO(0,"","",",",0,0,"");
  }

  ngOnInit(){
    const currentuser = localStorage.getItem('currentUser')
    if(currentuser!=null){
      this.userDTO = JSON.parse(currentuser);
      if(this.userDTO.usertype.toString()=="ADMIN"){
        this.isadmin = true;
      }

    }
    const snapshot: ActivatedRouteSnapshot = this.route.snapshot;
    this.id_product = snapshot.paramMap.get('id_product');

    this.productservice.read(this.id_product).subscribe((product) => {
      if (product != null) {
        this.productDTO = product;
        this.type = product.type;
        this.setImageUrls(product.id);
        this.productservice.getallbytype(product.type, product.productname, product.shop.id).subscribe((products) => {
          if (products.length > 0) {
            this.productList = products;
          }
        });
      }
    });
  }

  addToCart(id: number){

    let currentCart = localStorage.getItem("cartProducts");
    if(currentCart != null){
      this.cartList = JSON.parse(currentCart)
    }
     this.productservice.read(id).subscribe((product) =>{
       if(product != null){
         this.cartList.push(product);
         localStorage.removeItem("cartProducts")
         localStorage.setItem("cartProducts", JSON.stringify(this.cartList))
       }
    });
  }

  detailProduct(id_product: number){
    this.productservice.read(id_product).subscribe((product) => {
      if (product != null) {
        this.productDTO = product;
        this.type = product.type;

        this.productservice.getallbytype(product.type, product.productname, product.shop.id).subscribe((products) => {
          if (products.length > 0) {
            this.productList = products;
            this.router.navigate(['/user/product-detail', id_product]);
          }
        });
      }
    });
  }

  setImageUrls(idProduct:number){
    for(let i=0;i<this.productDTO.images.length;i++){
      this.productservice.getchosenimage(idProduct,i).subscribe((image)=>{
        if(image!==null){
          this.urls[i]=URL.createObjectURL(image);
        }
      })
    }
  }


}
