import { Component } from '@angular/core';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { Api } from '../services/api';
import { OnInit } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [Header,Footer],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {

  popularRecipes:any[]=[]
  testimonies:any[]=[]

  constructor(private api:Api){}

  getPopularRecipes(){
    this.api.popularRecipeApi().subscribe({
      next:(val:any)=>{
        console.log(val)
        this.popularRecipes=val
      },
      error:(err:any)=>{
        console.log(err)
      }
    })
  }

  getApprovedtestimonies(){
    this.api.approvedTestimoniesApi().subscribe({
      next:(res:any)=>{
        console.log(res)
        this.testimonies=res
      },
      error:(err:any)=>{
        console.log(err)
      }
    })
  }

  ngOnInit(): void {
    this.getPopularRecipes()
    this.getApprovedtestimonies()
  }


}
