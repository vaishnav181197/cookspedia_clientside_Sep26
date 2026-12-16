import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { OnInit } from '@angular/core';
import { Api } from '../services/api';
import { Recipe } from '../Model/recipeModel';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

@Component({
  selector: 'app-details',
  imports: [Header, Footer, RouterLink],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnInit {

  recipe_id: string = ""
  recipeDetails: Recipe | null = null;
  relatedRecipes: any[] = []

  constructor(private ar: ActivatedRoute, private api: Api) { }

  ngOnInit(): void {
    this.ar.params.subscribe({
      next: (val: any) => {
        console.log(val)
        this.recipe_id = val?.id
        this.getData()

      }
    })
  }

  getData() {
    if (sessionStorage.getItem('token')) {
      this.api.getRecipeDetails(this.recipe_id).subscribe({
        next: (val: any) => {
          console.log(val)
          this.recipeDetails = val
          this.getRelatedRecipes()
        },
        error: (err: any) => {
          console.log(err)
        }
      })
    }
  }

  getRelatedRecipes() {
    if (sessionStorage.getItem('token')) {
      console.log(this.recipeDetails?.cuisine)
      this.api.getRelatedRecipes(this.recipeDetails?.cuisine).subscribe({
        next: (res: any) => {
          console.log(res)
          this.relatedRecipes = res
        },
        error: (err: any) => {
          console.log(err)
        }
      })
    }


  }


  addDownload() {
    if (sessionStorage.getItem('token')) {
      this.api.addDownloadApi(this.recipe_id, { name: this.recipeDetails?.name, cuisine: this.recipeDetails?.cuisine, image: this.recipeDetails?.image }).subscribe({
        next: (res: any) => {
          alert("Recipe Downloaded!!")
          console.log(res)
          this.generatePDF()
        },
        error: (err: any) => {
          if (err.error) {
            alert(err.error)
          }
          alert("Download Failed!!")
        }
      })
    }
    else{
      alert("Please Login First!!")
    }


  }
  generatePDF(){
    let pdf=new jsPDF();
    let headingRow=[['Name','Cuisine','Ingredients','instructions','Calories','Servings']]
    let dataRow=[[this.recipeDetails?.name||'',this.recipeDetails?.cuisine||'',this.recipeDetails?.ingredients||'',this.recipeDetails?.instructions||'',
      this.recipeDetails?.caloriesPerServing||'',this.recipeDetails?.servings||''
    ]] 
    autoTable(pdf,{head:headingRow,body:dataRow})
    pdf.save(`${this.recipeDetails?.name}.pdf`)
  }

  addSavedRecipe(){
    this.api.addSavedRecipeApi(this.recipe_id,{name:this.recipeDetails?.name,image:this.recipeDetails?.image}).subscribe({
      next:(val:any)=>{
        alert("Recipe Saved!!")
      },
      error:(err:any)=>{
        if(err.error){
          alert(err.error)
        }
        alert("Saving Failed!!")
      }
    })
  }

}
