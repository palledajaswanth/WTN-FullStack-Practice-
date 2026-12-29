import { Component } from '@angular/core';

import { Header } from './components/header/header';
import { Footer } from './components/footer/footer';
import { Home } from './components/home/home';
import { Student } from './components/student/student';
import { StudentList } from './components/student-list/student-list';
import { DirectivesDemo } from './components/directives-demo/directives-demo';
import { Parent } from './components/parent/parent';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    Header,
    Footer,
    Home,
    Student,
    StudentList,
    DirectivesDemo,
    Parent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}