import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Home } from '../../components/home/home';
import { Student } from '../../components/student/student';
import { StudentList } from '../../components/student-list/student-list';
import { DirectivesDemo } from '../../components/directives-demo/directives-demo';
import { Parent } from '../../components/parent/parent';
import { LifecycleDemo } from '../../components/lifecycle-demo/lifecycle-demo';
import { StudentManagement } from '../../components/student-management/student-management';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    RouterLink,
    Home,
    Student,
    StudentList,
    DirectivesDemo,
    Parent,
    LifecycleDemo,
    StudentManagement
  ],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css'
})
export class HomePage {

  showExercises = false;

  toggleExercises(): void {

    this.showExercises = !this.showExercises;

  }

}