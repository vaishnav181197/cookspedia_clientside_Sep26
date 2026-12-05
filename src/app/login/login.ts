import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Api } from '../services/api';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [RouterLink, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  loginData: any = {
    email: "", password: ""
  }

  constructor(private api: Api, private router: Router) { }

  handleSubmit() {
    console.log(this.loginData)
    this.api.signInApi(this.loginData).subscribe({
      next: (val: any) => {
        console.log(val)
        sessionStorage.setItem('token', val?.token)
        sessionStorage.setItem('user', JSON.stringify(val?.user))
        alert("Login Successfull")
        if (val?.user?.userType === "user") {
          this.router.navigateByUrl('/')
        }
        else if (val?.user?.userType === "admin") {
          this.router.navigateByUrl('/admin')
        }
      },
      error: (err: any) => {
        console.log(err)
        if (err.error) {
          alert(err.error)
        }
        else {
          alert("Login Failed!!")
        }
      }
    })
  }

}
