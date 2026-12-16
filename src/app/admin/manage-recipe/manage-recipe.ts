import { Component } from '@angular/core';
import { Recipe } from '../../Model/recipeModel';

@Component({
  selector: 'app-manage-recipe',
  standalone: false,
  templateUrl: './manage-recipe.html',
  styleUrl: './manage-recipe.css',
})
export class ManageRecipe {

  ingredientsArray:string[]=[]
  instructionsArray:string[]=[]
  mealTypesArray:string[]=[]
  
  recipeData:Recipe={
    name:"",cuisine:"",caloriesPerServing:"",servings:"",cookTimeMinutes:"",prepTimeMinutes:"",difficulty:"",mealType:[],
    ingredients:[],instructions:[],image:""
  }


  handleSubmit(){
    console.log(this.recipeData)
  }


}
