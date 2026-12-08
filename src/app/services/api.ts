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


  getRecipeDetails(id:any){
    return this.http.get(`${this.base_url}/recipe/${id}`,{
      headers:{
        'Authorization':`Token ${sessionStorage.getItem('token')}`
      }
    })
  }

}
