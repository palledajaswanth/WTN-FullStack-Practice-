import {
  Component,
  OnInit,
  signal
} from '@angular/core';

import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { StudentApiService } from '../../services/student-api';
import { StudentInfo } from '../../models/student.model';

@Component({
  selector: 'app-students-page',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './students-page.html',
  styleUrl: './students-page.css'
})
export class StudentsPage implements OnInit {

  students = signal<StudentInfo[]>([]);

  loading = signal(false);

  deleting = signal<number | null>(null);

  error = signal('');

  message = signal('');

  searchText = '';

  constructor(private studentApi: StudentApiService) {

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
        this.loading.set(false);

        console.log('Students loaded from MySQL:', data);

      },

      error: error => {

        this.error.set(error.message);
        this.loading.set(false);

      }

    });

  }

  get filteredStudents(): StudentInfo[] {

    const search = this.searchText.trim().toLowerCase();

    return this.students().filter(student =>
      student.studentName.toLowerCase().includes(search) ||
      student.studentId.toString().includes(search) ||
      student.department.toLowerCase().includes(search) ||
      student.email.toLowerCase().includes(search)
    );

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

  deleteStudent(student: StudentInfo): void {

    if (!confirm('Delete student ' + student.studentName + '?')) {
      return;
    }

    this.deleting.set(student.studentId);
    this.error.set('');
    this.message.set('');

    this.studentApi.deleteStudent(student.studentId).subscribe({

      next: () => {

        this.message.set('Student deleted successfully.');
        this.deleting.set(null);

        this.loadStudents();

      },

      error: error => {

        this.error.set(error.message);
        this.deleting.set(null);

      }

    });

  }

}