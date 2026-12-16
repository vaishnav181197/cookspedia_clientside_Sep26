import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing-module';
import { Dashboard } from './dashboard/dashboard';
import { Recipes } from './recipes/recipes';
import { Users } from './users/users';
import { Feedback } from './feedback/feedback';
import { Downloads } from './downloads/downloads';
import { Sidebar } from './sidebar/sidebar';
import { ManageRecipe } from './manage-recipe/manage-recipe';
import { Router, RouterLink } from '@angular/router';
import { SearchPipe } from '../pipes/search-pipe';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    Dashboard,
    Recipes,
    Users,
    Feedback,
    Downloads,
    Sidebar,
    ManageRecipe
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
    RouterLink,
    SearchPipe,
    FormsModule
  ]
})
export class AdminModule { }
