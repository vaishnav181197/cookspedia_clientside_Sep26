import { Component } from '@angular/core';
import {Header} from '../header/header'
import {Footer} from '../footer/footer'
import { ProfileSidebar } from '../profile-sidebar/profile-sidebar';

@Component({
  selector: 'app-profile',
  imports: [Header,Footer,ProfileSidebar],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {

}
