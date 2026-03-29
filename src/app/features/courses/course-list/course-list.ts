import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [
     CommonModule,
    MatCardModule,
    MatButtonModule,
    MatInputModule,
    FormsModule
  ],
  templateUrl: './course-list.html',
  styleUrl: './course-list.scss',
})
export class CourseList {
   searchText = '';

  courses = [
    {
      title: 'Angular Mastery',
      category: 'Frontend',
      image: 'https://picsum.photos/300/200?1'
    },
    {
      title: '.NET Core API',
      category: 'Backend',
      image: 'https://picsum.photos/300/200?2'
    },
    {
      title: 'Full Stack Dev',
      category: 'FullStack',
      image: 'https://picsum.photos/300/200?3'
    }
  ];

  get filteredCourses() {
    return this.courses.filter(c =>
      c.title.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }
}
