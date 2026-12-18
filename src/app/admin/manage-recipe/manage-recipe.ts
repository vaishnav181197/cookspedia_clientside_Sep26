import { Component } from '@angular/core';
import { Recipe } from '../../Model/recipeModel';
import { Api } from '../../services/api';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { OnInit } from '@angular/core';

@Component({
  selector: 'app-manage-recipe',
  standalone: false,
  templateUrl: './manage-recipe.html',
  styleUrl: './manage-recipe.css',
})
export class ManageRecipe implements OnInit{

  recipe_id:any=""
  ingredientsArray: string[] = []
  instructionsArray: string[] = []
  mealTypesArray: string[] = []

  recipeData: Recipe = {
    name: "", cuisine: "", caloriesPerServing: "", servings: "", cookTimeMinutes: "", prepTimeMinutes: "", difficulty: "", mealType: [],
    ingredients: [], instructions: [], image: ""
  }

  constructor(private api:Api,private router:Router,private ar:ActivatedRoute){}

  ngOnInit(): void {
    this.ar.params.subscribe({
      next:(res:any)=>{
        console.log(res)
        this.recipe_id=res?.id
        this.api.getRecipeDetails(this.recipe_id).subscribe({
          next:(response:any)=>{
            console.log(response)
            this.recipeData=response
            this.mealTypesArray=this.recipeData?.mealType
            this.ingredientsArray=this.recipeData?.ingredients
            this.instructionsArray=this.recipeData?.instructions
          },
          error:(err:any)=>{
            console.log(err)
          }
        })
      }
    })
  }

  handleInput(ele: HTMLInputElement) {
    // console.log(ele.name)
    // console.log(ele.value)
    if (ele.name == "instructions") {
      this.instructionsArray.push(ele.value)
    }
    if (ele.name == "ingredients") {
      this.ingredientsArray.push(ele.value)
    }
    if (ele.name == "mealType") {
      this.mealTypesArray.push(ele.value)
    }
    ele.value = ""
  }

  removeInstruction(ins: string) {
    this.instructionsArray = this.instructionsArray.filter((item: string) => item != ins)
  }
  removeIngredient(ing: string) {
    this.ingredientsArray = this.ingredientsArray.filter((item: string) => item != ing)
  }
  removeMealType(meal: string) {
    this.mealTypesArray = this.mealTypesArray.filter((item: string) => item != meal)
  }


  handleSubmit() {
    console.log(this.recipeData)
    console.log(this.instructionsArray)
    console.log(this.ingredientsArray)
    const {name,cuisine, caloriesPerServing,servings, cookTimeMinutes,prepTimeMinutes,difficulty,image}=this.recipeData
    if(name && cuisine && caloriesPerServing && servings && cookTimeMinutes && prepTimeMinutes && difficulty && image && this.mealTypesArray.length>0 &&
      this.instructionsArray.length>0 && this.ingredientsArray.length>0
    ){
      this.recipeData.instructions=this.instructionsArray
      this.recipeData.ingredients=this.ingredientsArray
      this.recipeData.mealType=this.mealTypesArray
      this.api.addRecipeApi(this.recipeData).subscribe({
        next:(res:any)=>{
          alert("Recipe Added!")
          this.router.navigateByUrl('/admin/recipes')
        },
        error:(err:any)=>{
          alert("Adding Failed!! Something Went Wrong!!")
          if(err?.error){
            alert(err.error)
          }
        }
      })
    }
    else{
      alert("Enter Valid Inputs!!")
    }
  }

  handleUpdate(){
     const {name,cuisine, caloriesPerServing,servings, cookTimeMinutes,prepTimeMinutes,difficulty,image}=this.recipeData
    if(name && cuisine && caloriesPerServing && servings && cookTimeMinutes && prepTimeMinutes && difficulty && image && this.mealTypesArray.length>0 &&
      this.instructionsArray.length>0 && this.ingredientsArray.length>0
    ){
      this.recipeData.instructions=this.instructionsArray
      this.recipeData.ingredients=this.ingredientsArray
      this.recipeData.mealType=this.mealTypesArray
      this.api.editRecipeApi(this.recipe_id,this.recipeData).subscribe({
        next:(res:any)=>{
          alert("Recipe Updated!")
          this.router.navigateByUrl('/admin/recipes')
        },
        error:(err:any)=>{
          alert("Updating Failed!! Something Went Wrong!!")
          if(err?.error){
            alert(err.error)
          }
        }
      })
    }
    else{
      alert("Enter Valid Inputs!!")
    }
  }

}
