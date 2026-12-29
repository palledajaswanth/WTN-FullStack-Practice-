import {
  Component,
  OnInit,
  ViewChild,
  signal
} from '@angular/core';

import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

import {
  MatTableModule,
  MatTableDataSource
} from '@angular/material/table';

import {
  MatPaginator,
  MatPaginatorModule
} from '@angular/material/paginator';

import {
  MatSort,
  MatSortModule
} from '@angular/material/sort';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

import {
  MatDialog,
  MatDialogModule
} from '@angular/material/dialog';

import { StudentInfo } from '../../models/student.model';
import { StudentApiService } from '../../services/student-api';
import { DeleteDialog } from '../../components/delete-dialog/delete-dialog';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    DecimalPipe,
    RouterLink,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDialogModule
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  displayedColumns: string[] = [
    'studentId',
    'studentName',
    'department',
    'email',
    'marks',
    'result',
    'actions'
  ];

  dataSource = new MatTableDataSource<StudentInfo>([]);

  students = signal<StudentInfo[]>([]);

  loading = signal(false);

  deleting = signal(false);

  error = signal('');

  message = signal('');

  @ViewChild(MatPaginator)
  set paginator(value: MatPaginator) {

    this.dataSource.paginator = value;

  }

  @ViewChild(MatSort)
  set sort(value: MatSort) {

    this.dataSource.sort = value;

  }

  constructor(
    private studentApi: StudentApiService,
    private dialog: MatDialog
  ) {

  }

  ngOnInit(): void {

    this.loadStudents();

  }

  loadStudents(): void {

    this.loading.set(true);

    this.error.set('');

    this.studentApi.getStudents().subscribe({

      next: data => {

        this.students.set(data);

        this.dataSource.data = data;

        this.loading.set(false);

      },

      error: error => {

        this.error.set(error.message);

        this.loading.set(false);

      }

    });

  }

  get totalStudents(): number {

    return this.students().length;

  }

  get passedStudents(): number {

    return this.students().filter(
      student => student.marks >= 40
    ).length;

  }

  get failedStudents(): number {

    return this.students().filter(
      student => student.marks < 40
    ).length;

  }

  get averageMarks(): number {

    const data = this.students();

    if (data.length === 0) {
      return 0;
    }

    const total = data.reduce(
      (sum, student) => sum + student.marks,
      0
    );

    return total / data.length;

  }

  applyFilter(event: Event): void {

    const value =
      (event.target as HTMLInputElement).value;

    this.dataSource.filter =
      value.trim().toLowerCase();

    this.dataSource.paginator?.firstPage();

  }

  getGrade(marks: number): string {

    if (marks >= 90) return 'A+';

    if (marks >= 80) return 'A';

    if (marks >= 70) return 'B';

    if (marks >= 60) return 'C';

    if (marks >= 40) return 'D';

    return 'F';

  }

  deleteStudent(student: StudentInfo): void {

    if (this.deleting()) {
      return;
    }

    const dialogRef = this.dialog.open(
      DeleteDialog,
      {
        width: '420px',
        data: student
      }
    );

    dialogRef.afterClosed().subscribe(result => {

      if (result !== true) {
        return;
      }

      this.deleting.set(true);

      this.error.set('');

      this.message.set('');

      this.studentApi
        .deleteStudent(student.studentId)
        .subscribe({

          next: () => {

            this.message.set(
              'Student deleted successfully.'
            );

            this.deleting.set(false);

            this.loadStudents();

          },

          error: error => {

            this.error.set(error.message);

            this.deleting.set(false);

          }

        });

    });

  }

}