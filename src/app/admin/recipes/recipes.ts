import { Component } from '@angular/core';
import { Api } from '../../services/api';
import { OnInit } from '@angular/core';


@Component({
  selector: 'app-recipes',
  standalone: false,
  templateUrl: './recipes.html',
  styleUrl: './recipes.css',
})
export class Recipes implements OnInit {

  searchKeyword:string=""

  recipeList:any[]=[]

  constructor(private api:Api){}

  ngOnInit(): void {
    this.getData()
  }

  getData(){
    this.api.allRecipesApi().subscribe({
      next:(res:any)=>{
        console.log(res)
        this.recipeList=res
      },
      error:(err:any)=>{
        console.log(err)
      }
    })
  }

}
