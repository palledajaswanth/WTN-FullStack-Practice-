import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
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

  success = signal('');

  constructor(
    private studentApi: StudentApiService,
    private router: Router
  ) {

  }

  saveStudent(form: NgForm): void {

    this.error.set('');
    this.success.set('');

    if (form.invalid) {

      form.form.markAllAsTouched();

      this.error.set(
        'Please correct the validation errors.'
      );

      return;

    }

    if (this.saving()) {
      return;
    }

    this.saving.set(true);

    const payload: StudentInfo = {
      ...this.student,
      studentName: this.student.studentName.trim(),
      email: this.student.email.trim()
    };

    this.studentApi.addStudent(payload).subscribe({

      next: data => {

        console.log(
          'Template-driven form submitted:',
          data
        );

        this.saving.set(false);

        this.success.set(
          'Student registered successfully.'
        );

        this.router.navigate(['/students']);

      },

      error: error => {

        this.error.set(error.message);

        this.saving.set(false);

      }

    });

  }

  resetForm(form: NgForm): void {

    this.student = {
      studentId: 0,
      studentName: '',
      department: '',
      email: '',
      marks: 0
    };

    form.resetForm(this.student);

    this.error.set('');
    this.success.set('');

  }

}