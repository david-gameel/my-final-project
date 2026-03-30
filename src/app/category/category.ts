import { Component, OnInit, signal } from '@angular/core';
import { DataService } from '../data-service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-category',
  imports: [CommonModule,RouterLink],
  templateUrl: './category.html',
  styleUrl: './category.css',
})
export class Category implements OnInit {
  categories:any=null;
  isLoading=signal(true);
  constructor (private _DataService:DataService){
  }
  ngOnInit(){
    {
       this._DataService.AllCategories().subscribe((data)=>{
      this.categories=data;
      this.isLoading.set(false);
      console.log(data);
      console.log(this.categories);
     })
  }
  }


}
