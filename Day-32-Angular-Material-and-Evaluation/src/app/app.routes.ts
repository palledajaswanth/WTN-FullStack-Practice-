import { Routes } from '@angular/router';

import { Dashboard } from './pages/dashboard/dashboard';
import { HomePage } from './pages/home-page/home-page';
import { StudentDetails } from './pages/student-details/student-details';
import { AddStudent } from './pages/add-student/add-student';
import { ReactiveStudent } from './pages/reactive-student/reactive-student';
import { MaterialStudentForm } from './pages/material-student-form/material-student-form';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },

  {
    path: 'dashboard',
    component: Dashboard
  },

  {
    path: 'home',
    component: HomePage
  },

  {
    path: 'students',
    component: Dashboard
  },

  {
    path: 'students/:id',
    component: StudentDetails
  },

  {
    path: 'material-student',
    component: MaterialStudentForm
  },

  {
    path: 'material-edit/:id',
    component: MaterialStudentForm
  },

  {
    path: 'add-student',
    component: AddStudent
  },

  {
    path: 'reactive-student',
    component: ReactiveStudent
  },

  {
    path: 'edit-student/:id',
    component: ReactiveStudent
  },

  {
    path: '**',
    component: NotFound
  }

];