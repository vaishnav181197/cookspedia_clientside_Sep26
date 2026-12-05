import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgForm } from '@angular/forms';
import { Api } from '../services/api';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [RouterLink,FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  signUpForm:any={
    username:"",password:"",email:""
  }
  constructor(private api:Api,private router:Router){

  }


  handleSubmit(form:NgForm){
    console.log(form.value)
    this.api.signUpApi(form.value).subscribe({
      next:(val:any)=>{
        console.log(val)
        alert("Sign Up Successfull!!")
        this.router.navigateByUrl('/')
      },
      error:(err:any)=>{
        console.log(err)
        alert("Signup Failed!!")
      }
    })
  }

}
