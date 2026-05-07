import { AfterViewInit, Component, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { CustomerDataDTO } from 'src/dto/customerdatadto';
import { UserDTO } from 'src/dto/userdto';
import { CustomerDataService } from 'src/service/customerdata.service';
import {MatPaginator} from '@angular/material/paginator';
import { SelectionModel } from '@angular/cdk/collections';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { DialogdeleteuserprofileComponent } from '../dialogs/dialogdeleteuserprofile/dialogdeleteuserprofile.component';
import { UserService } from 'src/service/user.service';
import { DialogprofiledeletedsuccessComponent } from '../dialogs/dialogprofiledeletedsuccess/dialogprofiledeletedsuccess.component';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit, OnChanges {

  displayedColumns: string[] = ['select','name','email','gender','creationdate'];

  dataSource = new MatTableDataSource<CustomerDataDTO>;

  selection = new SelectionModel<CustomerDataDTO>(true, []);

  constructor(
    private service:CustomerDataService,
    private router: Router,
    private dialog:MatDialog,
    private userservice:UserService,

    ){
  }
  ngOnChanges(changes: SimpleChanges): void {
    // this.service.getAll().subscribe((customer)=>{
    //   if(customer!=null){
    //     this.dataSource=new MatTableDataSource<CustomerDataDTO>(customer);
    //   }
    // })
  }
  ngOnInit(): void {
    this.readUsers();
  }

  private readUsers() {
    this.service.getallnotnull().subscribe((customer) => {
      if (customer != null) {
        console.log(customer)
        this.dataSource = new MatTableDataSource<CustomerDataDTO>((customer as unknown as CustomerDataDTO[]));
      }
    });
  }

  /** Se lunghezza della source matcha con lunghezza dei model selectati. */
  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }
  /** Selects all rows if they are not all selected; otherwise clear selection. */
  toggleAllRows() {

    if (this.isAllSelected()) {
      this.selection.clear();
      return;
    }
    this.selection.select(...this.dataSource.data);
  }
  toDetail(id_user:number){
    this.router.navigate(['admin/userdetailadmin', id_user]);
  }
  deleteDialog(id_user:number){
    this.dialog.open(DialogdeleteuserprofileComponent, {
      width: '500px',height:'250px'
    }).afterClosed().subscribe((confirm)=>{
      if(confirm===true){
        this.delete(id_user);
      }
    })
  }
  delete(id:number) {
    this.userservice.delete(id).subscribe(() =>{
      this.dialog.open(DialogprofiledeletedsuccessComponent,
        {width:'500px',height:'250px'})
        this.readUsers()
    })
  }
}

