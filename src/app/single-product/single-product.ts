import { Component, OnInit, signal } from '@angular/core';
import { DataService } from '../data-service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-single-product',
  imports: [],
  templateUrl: './single-product.html',
  styleUrl: './single-product.css',
})
export class SingleProduct implements OnInit{
      mySingleProduct:any=null;
   isLoading=signal(true);
   myerror=signal('');
 

   constructor(private _DataService:DataService,private _ActivatedRoute:ActivatedRoute){
   }
   
   ngOnInit(){
    let myID=this._ActivatedRoute.snapshot.params["id"];
    console.log(myID);
      this._DataService.SingleProduct(myID).subscribe({
        
            next:(data)=>{
              console.log("test1")
        this.mySingleProduct=data;
        console.log("test2")
        this.isLoading.set(false);
        console.log("test3")
        console.log(this.mySingleProduct);
            },
            error:(error)=>{
              this.myerror.set(error);
              this.isLoading.set(false);
              console.log(error);
                        }
      })
   }
}
