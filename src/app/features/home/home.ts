import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatCard, MatCardActions, MatCardContent } from '@angular/material/card';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [MatCard,MatCardContent,MatCardActions,CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  courses = [
    {
      title: 'Angular Mastery',
      description: 'Learn Angular from scratch',
      image: 'assets/Logo01.png'
    },
    {
      title: '.NET Core API',
      description: 'Build powerful backend',
      image: 'assets/Logo02.png'
    },
    {
      title: 'Full Stack Dev',
      description: 'Angular + .NET project',
      image: 'assets/Logo01.png'
    }
  ];
}
