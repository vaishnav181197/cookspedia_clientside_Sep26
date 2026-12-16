import { Component } from '@angular/core';
import {Header} from '../header/header'
import {Footer} from '../footer/footer'
import { ProfileSidebar } from '../profile-sidebar/profile-sidebar';
import { Api } from '../services/api';
import { OnInit } from '@angular/core';

@Component({
  selector: 'app-profile',
  imports: [Header,Footer,ProfileSidebar],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile implements OnInit{

  downloads:any[]=[]

  constructor(private api:Api){}

  ngOnInit(): void {
    this.api.downloadListApi().subscribe({
      next:(res:any)=>{
        this.downloads=res
      }
    })
  }

}
