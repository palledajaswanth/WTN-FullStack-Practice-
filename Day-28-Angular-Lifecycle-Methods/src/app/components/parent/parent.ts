import { Component } from '@angular/core';
import { Child } from '../child/child';
import { StudentCard } from '../student-card/student-card';
import { StudentInfo } from '../../models/student.model';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [Child, StudentCard],
  templateUrl: './parent.html',
  styleUrl: './parent.css'
})
export class Parent {

  students: StudentInfo[] = [
    {
      studentId: 101,
      studentName: 'Rahul',
      department: 'CSE',
      email: 'rahul@example.com',
      marks: 95
    },
    {
      studentId: 102,
      studentName: 'Priya',
      department: 'ECE',
      email: 'priya@example.com',
      marks: 89
    },
    {
      studentId: 103,
      studentName: 'Arjun',
      department: 'CSE',
      email: 'arjun@example.com',
      marks: 92
    },
    {
      studentId: 104,
      studentName: 'Sneha',
      department: 'IT',
      email: 'sneha@example.com',
      marks: 87
    },
    {
      studentId: 105,
      studentName: 'Karthik',
      department: 'CSE',
      email: 'karthik@example.com',
      marks: 96
    },
    {
      studentId: 106,
      studentName: 'Azaad',
      department: 'CSE',
      email: 'azaad@example.com',
      marks: 98
    },
    {
      studentId: 107,
      studentName: 'Varun',
      department: 'EEE',
      email: 'varun@example.com',
      marks: 35
    }
  ];

  currentIndex: number = 0;

  selectedStudent: StudentInfo | null = null;

  message: string = '';

  get currentStudent(): StudentInfo {
    return this.students[this.currentIndex];
  }

  nextStudent(): void {

    this.currentIndex =
      (this.currentIndex + 1) % this.students.length;

  }

  previousStudent(): void {

    this.currentIndex =
      (this.currentIndex - 1 + this.students.length)
      % this.students.length;

  }

  handleStudentSelection(student: StudentInfo): void {

    this.selectedStudent = student;

    this.message =
      'Student selected successfully: ' + student.studentName;

    console.log('Student received by Parent:', student);

  }

  clearSelection(): void {

    this.selectedStudent = null;
    this.message = '';

  }

}