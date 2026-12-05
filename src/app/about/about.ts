import { Component } from '@angular/core';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { UpperCasePipe,LowerCasePipe,CurrencyPipe,DatePipe,PercentPipe } from '@angular/common';

@Component({
  selector: 'app-about',
  imports: [Header,Footer,UpperCasePipe,CurrencyPipe,DatePipe,PercentPipe],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {

  chefs:any[]=[
    {id:1,name:"John Stewart",joining_date:"2022-12-12",salary:120000,attendance:0.75},
    {id:2,name:"Hal Jordan",joining_date:"2016-10-01",salary:250000,attendance:0.68},
    {id:3,name:"Guy Gardner",joining_date:"2026-08-06",salary:85000,attendance:0.95},
    {id:4,name:"Clark Kent",joining_date:"2025-07-02",salary:100000,attendance:0.88},
  ]

}
