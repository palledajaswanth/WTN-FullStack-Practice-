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

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';

import { StudentApiService } from '../../services/student-api';
import { StudentInfo } from '../../models/student.model';

@Component({
  selector: 'app-material-student-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule
  ],
  templateUrl: './material-student-form.html',
  styleUrl: './material-student-form.css'
})
export class MaterialStudentForm implements OnInit {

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

  get f() {

    return this.studentForm.controls;

  }

  loadStudent(): void {

    this.loading.set(true);

    this.loadFailed.set(false);

    this.error.set('');

    this.studentApi.getStudentById(this.editId)
      .subscribe({

        next: student => {

          this.studentForm.reset(student);

          this.loading.set(false);

        },

        error: error => {

          this.error.set(error.message);

          this.loading.set(false);

          this.loadFailed.set(true);

        }

      });

  }

  saveStudent(): void {

    if (
      this.saving() ||
      this.loading() ||
      this.loadFailed()
    ) {
      return;
    }

    this.error.set('');

    if (this.studentForm.invalid) {

      this.studentForm.markAllAsTouched();

      this.error.set(
        'Please correct the validation errors.'
      );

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
          'Material form submitted:',
          response
        );

        this.saving.set(false);

        this.router.navigate(['/dashboard']);

      },

      error: error => {

        this.error.set(error.message);

        this.saving.set(false);

      }

    });

  }

  resetForm(): void {

    this.error.set('');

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