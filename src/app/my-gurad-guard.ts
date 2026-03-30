import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { DataService } from './data-service';

export const myGuradGuard: CanActivateFn = (route, state) => {
  let dataService=inject(DataService);
   let router=inject(Router);
let test:any;
dataService.isLogined.subscribe((x)=>{
  test=x;
})
if(test==true){
 return true;
}else{
  router.navigate(['/login']);
  return false;
}

};
