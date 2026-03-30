import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Category } from './category/category';
import { Products } from './products/products';
import { SingleProduct } from './single-product/single-product';
import { Register } from './register/register';
import { Login } from './login/login';
import { myGuradGuard } from './my-gurad-guard';

export const routes: Routes = [
{path:'',redirectTo:"/login",pathMatch:'full'},
{path:'home',component:Home,canActivate:[myGuradGuard]},
{path:'category',component:Category,canActivate:[myGuradGuard]},
{path:'products/:cat',component:Products,canActivate:[myGuradGuard]},
{path:'singleProduct/:id',component:SingleProduct,canActivate:[myGuradGuard]
},
{path:'register',component:Register},
{path:'login',component:Login},
{path:"**",component:Login}
];
