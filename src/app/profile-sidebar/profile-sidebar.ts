import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Api } from '../services/api';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile-sidebar',
  imports: [FormsModule],
  templateUrl: './profile-sidebar.html',
  styleUrl: './profile-sidebar.css',
})
export class ProfileSidebar implements OnInit {

  userData: any = {}
  userName:string=""
  profilePic:string=""

  constructor(private api:Api,private router:Router){}

  ngOnInit(): void {
    if(sessionStorage.getItem('user')){
      this.userData=JSON.parse(sessionStorage.getItem('user')||"")
      this.userName=this.userData?.username
      this.profilePic=this.userData?.picture
    }
  }

  onFileSelected(event:Event){
    const input=event.target as HTMLInputElement
    if(input.files && input.files.length>0){
      const file=input.files[0]
      const reader=new FileReader();
      reader.onload=()=>{
        this.profilePic=reader.result as string
        console.log(this.profilePic)
      }
      reader.readAsDataURL(file)
    }
  }

  handleSubmit(){
    console.log(this.userName)
    console.log(this.profilePic)
    if(this.userName && this.profilePic){
      this.api.updateProfileApi({username:this.userName,picture:this.profilePic}).subscribe({
        next:(res:any)=>{
          alert("Profile Updated Successfully!!")
          sessionStorage.clear()
          this.router.navigateByUrl('/signin')
        },
        error:(err:any)=>{
          console.log(err)
          alert("Failed!! Something Went Wrong!!")
        }
      })
    }
    else{
      alert("Enter valid Inputs!!")
    }
  }



}
