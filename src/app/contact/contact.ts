import { Component } from '@angular/core';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { FormGroup, ReactiveFormsModule,Validators } from '@angular/forms';
import { FormBuilder } from '@angular/forms';
import { inject } from '@angular/core';
import { Api } from '../services/api';

@Component({
  selector: 'app-contact',
  imports: [Header,Footer,ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {

    fb:FormBuilder=inject(FormBuilder)
    api:Api=inject(Api)

    testimonyForm:FormGroup=this.fb.group({
      name:['',[Validators.required,Validators.minLength(3)]],
      email:['',[Validators.required,Validators.pattern("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$")]],
      testimony:['',[Validators.required]]
    })

    handleSubmit(){
      if(this.testimonyForm.valid){
        this.api.addTestimonyApi(this.testimonyForm.value).subscribe({
          next:(res:any)=>{
            alert("Testimony Submitted!!")
            this.testimonyForm.reset()
          },
          error:(err:any)=>{
            if(err.error){
              alert(err.error)
            }
            alert("Submission Failed!!")
          }
        })
      }
      else{
        alert("Enter Valid Inputs!!")
      }

    }


}
