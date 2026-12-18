import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { Recipes } from './recipes/recipes';
import { Downloads } from './downloads/downloads';
import { Users } from './users/users';
import { ManageRecipe } from './manage-recipe/manage-recipe';
import { Feedback } from './feedback/feedback';

const routes: Routes = [
  {path:'',component:Dashboard},
  {path:'recipes',component:Recipes},
  {path:'recipe/add',component:ManageRecipe},
  {path:'recipe/edit/:id',component:ManageRecipe},
  {path:'downloads',component:Downloads},
  {path:'users',component:Users},
  {path:'feedbacks',component:Feedback},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
