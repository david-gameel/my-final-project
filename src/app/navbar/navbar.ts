import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { DataService } from '../data-service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink,RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  myLogin:any=false;
  constructor(private _DataService:DataService,private _Router:Router){
    this._DataService.isLogined.subscribe((x)=>{
this.myLogin=x;
 console.log(this._DataService.isLogined)
   console.log(this.myLogin);
    })
  
  }
  logout(){
      this._DataService.isLogined.next(false);
  this._Router.navigate(['/login']);
  }
}
