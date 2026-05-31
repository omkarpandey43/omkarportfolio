import { Routes } from '@angular/router';
import { HomePageComponentComponent } from './component/home-page-component/home-page-component.component';
import { CreateAnswerComponent } from './component/create-answer/create-answer.component';
import path from 'path';
import { ChildComponent } from './component/create-answer/child/child/child.component';
import { PadhLoComponent } from './component/home-page-component/padh-lo/padh-lo.component';
import { PortfolioComponent } from './component/portfolio/portfolio.component';
import { UserDetailsComponent } from './component/user-details/user-details.component';
import { CreateUserComponent } from './component/create-user/create-user.component';

export const routes: Routes = [

   
   {
    path: 'portFolio', component: PortfolioComponent
   },
   {
    path: 'home', component: HomePageComponentComponent,
    children: [
      { path: "padhlo", component: PadhLoComponent }
    ]
   },
   {
    path: "create-answer", component: CreateAnswerComponent,
    children: [
      { path: "child", component: ChildComponent }
    ]
   },
   {
    path:'user_details',component:UserDetailsComponent,
   },
   {
    path:'create-user',component:CreateUserComponent,
   },{
    path: '',redirectTo: 'portFolio',pathMatch: 'full'
   }

];
