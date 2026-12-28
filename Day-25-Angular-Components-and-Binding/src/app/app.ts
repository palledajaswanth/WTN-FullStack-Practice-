import { Component } from '@angular/core';

import { Header } from './components/header/header';
import { Footer } from './components/footer/footer';
import { Home } from './components/home/home';
import { Student } from './components/student/student';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    Header,
    Footer,
    Home,
    Student
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}