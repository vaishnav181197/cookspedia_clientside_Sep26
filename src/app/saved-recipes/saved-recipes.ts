import { Component } from '@angular/core';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { Api } from '../services/api';
import { OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-saved-recipes',
  imports: [Header,Footer,RouterLink],
  templateUrl: './saved-recipes.html',
  styleUrl: './saved-recipes.css',
})
export class SavedRecipes implements OnInit{

  savedRecipeList:any[]=[]

  constructor(private api:Api){}

  ngOnInit(): void {
    this.getData()
  }

  getData(){
    this.api.allSavedRecipesApi().subscribe({
      next:(val:any)=>{
        console.log(val)
        this.savedRecipeList=val
      },
      error:(err:any)=>{
        console.log(err)
      }
    })
  }

  removeSavedRecipe(id:any){
    this.api.removeSavedRecipeApi(id).subscribe({
      next:(res:any)=>{
        alert("Recipe Removed From Saved List!!")
        this.getData()
      },
      error:(err:any)=>{
        alert("Something Went Wrong!! Removing Recipe Failed!!")
      }
    })
  }

}
