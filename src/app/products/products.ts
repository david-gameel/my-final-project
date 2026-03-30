import { Component, OnInit, signal } from '@angular/core';
import { DataService } from '../data-service';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-products',
  imports: [RouterLink],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit{
   products=signal<any[]>([]);
   isLoading=signal(true);
   myerror=signal('');

   constructor(private _DataService:DataService,private _ActivatedRoute:ActivatedRoute){
   }
   
   ngOnInit(){
    let myCAT=this._ActivatedRoute.snapshot.params['cat'];
      this._DataService.AllProducts(myCAT).subscribe({
            next:(data)=>{
        this.products.set(data.products);
        this.isLoading.set(false);
        console.log(data.products);
            },
            error:(error)=>{
              this.myerror.set(error);
              this.isLoading.set(false);
              console.log(error);
                        }
      })
   }


}
