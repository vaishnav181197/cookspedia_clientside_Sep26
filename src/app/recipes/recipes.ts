import { Component } from '@angular/core';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { Api } from '../services/api';
import { OnInit } from '@angular/core';
import { SearchPipe } from '../pipes/search-pipe';
import { FormsModule } from '@angular/forms';
import { FilterPipe } from '../pipes/filter-pipe';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-recipes',
  imports: [Header,Footer,SearchPipe,FormsModule,FilterPipe,RouterLink],
  templateUrl: './recipes.html',
  styleUrl: './recipes.css',
})
export class Recipes implements OnInit{

  recipeList:any[]=[]
  cuisines:any[]=[]
  mealTypes:any[]=[]
  searchkeyword:any=""
  filterKeyword:any=""
  constructor(private api:Api){}

  getAllRecipeApi(){
    this.api.allRecipesApi().subscribe({
      next:(val:any)=>{
        console.log(val)
        this.recipeList=val
        
        this.recipeList.forEach((item:any)=>{
          if(!this.cuisines.includes(item.cuisine)){
            this.cuisines.push(item.cuisine)
          }
        })

        const mealTypeArray=this.recipeList.map((item:any)=>item?.mealType)
        mealTypeArray.flat().forEach((item:any)=>{
          if(!this.mealTypes.includes(item)){
            this.mealTypes.push(item)
          }
        })
        console.log(this.mealTypes)
       
      },
      error:(err:any)=>{
        console.log(err)
      }
    })
  }

  ngOnInit(): void {
    this.getAllRecipeApi()
  }

  getFilterKeyword(val:any){
    this.filterKeyword=val
  }

}
