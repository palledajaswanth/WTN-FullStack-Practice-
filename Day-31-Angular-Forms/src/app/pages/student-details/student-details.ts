import {
  Component,
  OnInit,
  DestroyRef,
  inject,
  signal
} from '@angular/core';

import {
  ActivatedRoute,
  RouterLink
} from '@angular/router';

import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import {
  switchMap,
  catchError,
  of
} from 'rxjs';

import { StudentApiService } from '../../services/student-api';
import { StudentInfo } from '../../models/student.model';

@Component({
  selector: 'app-student-details',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './student-details.html',
  styleUrl: './student-details.css'
})
export class StudentDetails implements OnInit {

  student = signal<StudentInfo | null>(null);

  loading = signal(true);

  error = signal('');

  private destroyRef = inject(DestroyRef);

  constructor(
    private route: ActivatedRoute,
    private studentApi: StudentApiService
  ) {

  }

  ngOnInit(): void {

    this.route.paramMap.pipe(

      switchMap(params => {

        const id = Number(params.get('id'));

        this.loading.set(true);
        this.error.set('');
        this.student.set(null);

        if (!Number.isInteger(id) || id <= 0) {

          this.error.set('Invalid Student ID.');

          return of(null);

        }

        console.log('Student ID from URL:', id);

        return this.studentApi.getStudentById(id).pipe(

          catchError(error => {

            this.error.set(error.message);

            return of(null);

          })

        );

      }),

      takeUntilDestroyed(this.destroyRef)

    ).subscribe(data => {

      this.student.set(data);
      this.loading.set(false);

    });

  }

  getGrade(marks: number): string {

    if (marks >= 90) return 'A+';
    if (marks >= 80) return 'A';
    if (marks >= 70) return 'B';
    if (marks >= 60) return 'C';
    if (marks >= 40) return 'D';

    return 'F';

  }

}