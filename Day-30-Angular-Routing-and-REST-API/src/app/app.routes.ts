import { Routes } from '@angular/router';

import { HomePage } from './pages/home-page/home-page';
import { StudentsPage } from './pages/students-page/students-page';
import { StudentDetails } from './pages/student-details/student-details';
import { AddStudent } from './pages/add-student/add-student';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },

  {
    path: 'home',
    component: HomePage
  },

  {
    path: 'students',
    component: StudentsPage
  },

  {
    path: 'students/:id',
    component: StudentDetails
  },

  {
    path: 'add-student',
    component: AddStudent
  },

  {
    path: '**',
    component: NotFound
  }

];