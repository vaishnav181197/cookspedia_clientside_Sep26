import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Api {
  base_url: string = "http://localhost:3000"
  // http: any = inject(HttpClient)
  constructor(private http:HttpClient){

  }

  popularRecipeApi(){
    return this.http.get(`${this.base_url}/popular`)
  }

  allRecipesApi(){
    return this.http.get(`${this.base_url}/allrecipes`)
  }

  signUpApi(data:any){
    return this.http.post(`${this.base_url}/signup`,data)
  }

  signInApi(data:any){
    return this.http.post(`${this.base_url}/signin`,data)
  }

  addTestimonyApi(data:any){
    return this.http.post(`${this.base_url}/addtestimony`,data)
  }

  approvedTestimoniesApi(){
    return this.http.get(`${this.base_url}/approvedtestimonies`)
  }


  appendToken(){
    if(sessionStorage.getItem('token')){
      const header={
        headers:{
          'Authorization':`Token ${sessionStorage.getItem('token')}`
        }
      }
      return header
    }
    return {}
  }


  getRecipeDetails(id:any){
    return this.http.get(`${this.base_url}/recipe/${id}`,this.appendToken())
  }

  getRelatedRecipes(cuisine:any){
    return this.http.get(`${this.base_url}/related-recipe?cuisine=${cuisine}`,this.appendToken())
  }

  addDownloadApi(id:any,data:any){
    return this.http.post(`${this.base_url}/adddownload/${id}`,data,this.appendToken())
  }

  addSavedRecipeApi(id:any,data:any){
    return this.http.post(`${this.base_url}/save-recipe/${id}`,data,this.appendToken())
  }

  allSavedRecipesApi(){
    return this.http.get(`${this.base_url}/save-list`,this.appendToken())
  }

  removeSavedRecipeApi(id:any){
    return this.http.delete(`${this.base_url}/remove-save-recipe/${id}`,this.appendToken())
  }

  downloadListApi(){
    return this.http.get(`${this.base_url}/downloadlist`,this.appendToken())
  }

  updateProfileApi(data:any){
    return this.http.put(`${this.base_url}/update-profile`,data,this.appendToken())
  }

  addRecipeApi(data:any){
    return this.http.post(`${this.base_url}/addrecipe`,data,this.appendToken())
  }

  editRecipeApi(id:any,data:any){
    return this.http.put(`${this.base_url}/update-recipe/${id}`,data,this.appendToken())
  }

  deleteRecipeApi(id:any){
    return this.http.delete(`${this.base_url}/delete-recipe/${id}`,this.appendToken())
  }

}
