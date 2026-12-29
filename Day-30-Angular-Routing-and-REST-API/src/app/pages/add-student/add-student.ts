import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { StudentApiService } from '../../services/student-api';
import { StudentInfo } from '../../models/student.model';

@Component({
  selector: 'app-add-student',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './add-student.html',
  styleUrl: './add-student.css'
})
export class AddStudent {

  student: StudentInfo = {
    studentId: 0,
    studentName: '',
    department: '',
    email: '',
    marks: 0
  };

  departments = [
    'CSE',
    'ECE',
    'IT',
    'EEE',
    'MECH',
    'CIVIL'
  ];

  saving = signal(false);

  error = signal('');

  constructor(
    private studentApi: StudentApiService,
    private router: Router
  ) {

  }

  saveStudent(): void {

    this.error.set('');

    if (
      !Number.isInteger(this.student.studentId) ||
      this.student.studentId <= 0 ||
      this.student.studentId > 2147483647
    ) {

      this.error.set('Enter a valid Student ID.');
      return;

    }

    if (!this.student.studentName.trim()) {

      this.error.set('Student name is required.');
      return;

    }

    if (!this.departments.includes(this.student.department)) {

      this.error.set('Select a valid department.');
      return;

    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        this.student.email.trim()
      )
    ) {

      this.error.set('Enter a valid email address.');
      return;

    }

    if (
      !Number.isFinite(this.student.marks) ||
      this.student.marks < 0 ||
      this.student.marks > 100
    ) {

      this.error.set('Marks must be between 0 and 100.');
      return;

    }

    this.saving.set(true);

    const payload = {
      ...this.student,
      studentName: this.student.studentName.trim(),
      email: this.student.email.trim()
    };

    this.studentApi.addStudent(payload).subscribe({

      next: data => {

        console.log('Student registered:', data);

        this.saving.set(false);

        this.router.navigate(['/students']);

      },

      error: error => {

        this.error.set(error.message);
        this.saving.set(false);

      }

    });

  }

  resetForm(): void {

    this.student = {
      studentId: 0,
      studentName: '',
      department: '',
      email: '',
      marks: 0
    };

    this.error.set('');

  }

}