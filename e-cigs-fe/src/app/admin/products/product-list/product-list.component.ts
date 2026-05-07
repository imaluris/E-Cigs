import { LiveAnnouncer } from '@angular/cdk/a11y';
import { SelectionModel } from '@angular/cdk/collections';
import { DatePipe } from '@angular/common';
import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { MatSort, Sort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { ProductDTO } from 'src/dto/productdto';
import { UserDTO } from 'src/dto/userdto';
import { ProductService } from 'src/service/product.service';
import { ConfirmDeleteDialogComponent } from '../confirm-delete-dialog/confirm-delete-dialog.component';
import { ShopService } from 'src/service/shop.service';
import { ShopDTO } from '../../../../dto/shopdto';
import { DialogdeleteproductsuccessComponent } from '../../dialogs/dialogdeleteproductsuccess/dialogdeleteproductsuccess.component';

@Component({
  selector: 'product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit{
  user!: UserDTO;
  productList: ProductDTO[] = [];
  displayedColumns: string[] = ['select','productname','type','serial','price'];
  dataSource!: MatTableDataSource<ProductDTO>;
  selection = new SelectionModel<ProductDTO>(true, []);
  shopDTO: ShopDTO;


  constructor(private productservice: ProductService,private shopservice: ShopService, public dialog: MatDialog, private router: Router, private datePipe: DatePipe, private _liveAnnouncer: LiveAnnouncer) {
    this.dataSource = new MatTableDataSource<ProductDTO>(this.productList);
    this.shopDTO = new ShopDTO(0,"","","","","","");
  }

  ngOnInit() {
    const currentuser = localStorage.getItem('currentUser')
    if(currentuser!=null){
      this.user = JSON.parse(currentuser);
      this.shopservice.readfromuser(this.user.id).subscribe((shop) => {
        this.shopDTO = shop;
        this.getProducts(this.shopDTO.id);
      });

    }
  }


  @ViewChild(MatSort) sort!: MatSort;

    announceSortChange(sortState: Sort) {
      if (sortState.direction) {
        this._liveAnnouncer.announce(`Sorted ${sortState.direction}ending`);
      } else {
        this._liveAnnouncer.announce('Sorting cleared');
      }
    }


  openProduct(id_product: number) {
    this.router.navigate(['admin/product-detail', id_product]);
  }

  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }

  toggleAllRows() {
    if (this.isAllSelected()) {
      this.selection.clear();
      return;
    }

    this.selection.select(...this.dataSource.data);
  }

  checkboxLabel(row?: ProductDTO): string {
    if (!row) {
      return `${this.isAllSelected() ? 'deselect' : 'select'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${row.id + 1}`;

  }

  openDialog(parametro: number): void {
      this.dialog.open(ConfirmDeleteDialogComponent, {
      width: '450px',
      height:'250px',
    }).afterClosed().subscribe((deletebutton)=>{
      if(deletebutton = true){
        this.deleteProduct(parametro);
      }
    })
  }
  openSuccessDialog(): void {
    this.dialog.open(DialogdeleteproductsuccessComponent, {
    width: '450px',
    height:'250px',
  })

}

  deleteProduct(id_product: number): void{
    this.productservice.delete(id_product).subscribe((product)=>{
      this.getProducts(this.shopDTO.id);
        this.openSuccessDialog();
    })

  }

  getProducts(id_shop: number): void{
    this.productservice.getallshopproducts(id_shop).subscribe((products) => {
      if(products.length != 0) {
        this.productList=products;
        this.dataSource = new MatTableDataSource<ProductDTO>(products);
        this.dataSource.sort = this.sort;
      }
});
  }

  openUpdateProduct(id_product: number): void{
    //provare a passare dto product con service
    this.router.navigate(['admin/updateproduct', id_product]);
  }
}
