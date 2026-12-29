import {
  Component,
  OnInit,
  inject,
  signal
} from '@angular/core';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import {
  ActivatedRoute,
  Router,
  RouterLink
} from '@angular/router';

import { StudentApiService } from '../../services/student-api';
import { StudentInfo } from '../../models/student.model';

@Component({
  selector: 'app-reactive-student',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './reactive-student.html',
  styleUrl: './reactive-student.css'
})
export class ReactiveStudent implements OnInit {

  private fb = inject(FormBuilder);

  departments = [
    'CSE',
    'ECE',
    'IT',
    'EEE',
    'MECH',
    'CIVIL'
  ];

  isEditing = signal(false);

  loading = signal(false);

  saving = signal(false);

  loadFailed = signal(false);

  error = signal('');

  success = signal('');

  submitted = false;

  editId = 0;

  studentForm = this.fb.nonNullable.group({

    studentId: [
      0,
      [
        Validators.required,
        Validators.min(1),
        Validators.max(2147483647),
        Validators.pattern(/^[1-9][0-9]*$/)
      ]
    ],

    studentName: [
      '',
      [
        Validators.required,
        Validators.minLength(3),
        Validators.pattern(/^[A-Za-z]+( [A-Za-z]+)*$/)
      ]
    ],

    department: [
      '',
      [
        Validators.required,
        Validators.pattern(/^(CSE|ECE|IT|EEE|MECH|CIVIL)$/)
      ]
    ],

    email: [
      '',
      [
        Validators.required,
        Validators.email
      ]
    ],

    marks: [
      0,
      [
        Validators.required,
        Validators.min(0),
        Validators.max(100)
      ]
    ]

  });

  constructor(
    private studentApi: StudentApiService,
    private route: ActivatedRoute,
    private router: Router
  ) {

  }

  ngOnInit(): void {

    const id = this.route.snapshot.paramMap.get('id');

    if (id !== null) {

      this.isEditing.set(true);

      this.editId = Number(id);

      if (
        !Number.isInteger(this.editId) ||
        this.editId <= 0 ||
        this.editId > 2147483647
      ) {

        this.error.set('Invalid Student ID.');

        this.loadFailed.set(true);

        return;

      }

      this.loadStudent();

    }

  }

  loadStudent(): void {

    this.loading.set(true);

    this.loadFailed.set(false);

    this.error.set('');

    this.studentApi.getStudentById(this.editId).subscribe({

      next: student => {

        this.studentForm.patchValue(student);

        this.studentForm.markAsPristine();

        this.studentForm.markAsUntouched();

        this.loading.set(false);

        console.log(
          'Student loaded for editing:',
          student
        );

      },

      error: error => {

        this.error.set(error.message);

        this.loading.set(false);

        this.loadFailed.set(true);

      }

    });

  }

  get f() {

    return this.studentForm.controls;

  }

  showError(
    field: keyof typeof this.studentForm.controls
  ): boolean {

    const control = this.studentForm.controls[field];

    return control.invalid &&
      (control.touched || this.submitted);

  }

  saveStudent(): void {

    this.submitted = true;

    this.error.set('');

    this.success.set('');

    if (this.studentForm.invalid) {

      this.studentForm.markAllAsTouched();

      this.error.set(
        'Please correct the validation errors.'
      );

      return;

    }

    if (
      this.saving() ||
      this.loading() ||
      this.loadFailed()
    ) {
      return;
    }

    const data = this.studentForm.getRawValue();

    const student: StudentInfo = {
      ...data,
      studentId: this.isEditing()
        ? this.editId
        : data.studentId,
      studentName: data.studentName.trim(),
      email: data.email.trim()
    };

    this.saving.set(true);

    const request = this.isEditing()
      ? this.studentApi.updateStudent(
          this.editId,
          student
        )
      : this.studentApi.addStudent(student);

    request.subscribe({

      next: response => {

        console.log(
          'Reactive form submitted:',
          response
        );

        this.saving.set(false);

        this.success.set(
          this.isEditing()
            ? 'Student updated successfully.'
            : 'Student registered successfully.'
        );

        this.router.navigate(['/students']);

      },

      error: error => {

        this.error.set(error.message);

        this.saving.set(false);

      }

    });

  }

  resetForm(): void {

    this.submitted = false;

    this.error.set('');

    this.success.set('');

    if (this.isEditing()) {

      this.loadStudent();

    } else {

      this.studentForm.reset({

        studentId: 0,
        studentName: '',
        department: '',
        email: '',
        marks: 0

      });

    }

  }

}