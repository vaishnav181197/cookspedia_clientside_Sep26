import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {

  username:string=""

  constructor(private router:Router){}


  ngOnInit(): void {
    if(sessionStorage.getItem('token') && sessionStorage.getItem('user')){
      this.username=JSON.parse(sessionStorage.getItem('user')||"").username
    }
  }

  handleLogout(){
    sessionStorage.clear()
    alert("Logged Out!!")
    this.router.navigateByUrl('/signin')
  }

}
