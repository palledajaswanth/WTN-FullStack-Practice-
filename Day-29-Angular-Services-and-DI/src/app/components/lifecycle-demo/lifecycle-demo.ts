import { Component, OnInit } from '@angular/core';

import { LifecycleChild } from '../lifecycle-child/lifecycle-child';

import { StudentInfo } from '../../models/student.model';

@Component({
  selector: 'app-lifecycle-demo',
  standalone: true,
  imports: [LifecycleChild],
  templateUrl: './lifecycle-demo.html',
  styleUrl: './lifecycle-demo.css'
})
export class LifecycleDemo implements OnInit {

  students: StudentInfo[] = [];

  currentIndex: number = 0;

  showChild: boolean = true;

  message: string = '';

  hooks = [
    {
      name: 'ngOnChanges()',
      description: 'Tracks changes in input properties.',
      execution: 'Whenever inputs change'
    },
    {
      name: 'ngOnInit()',
      description: 'Initializes component data and resources.',
      execution: 'Once'
    },
    {
      name: 'ngDoCheck()',
      description: 'Performs custom change detection checks.',
      execution: 'During component checks'
    },
    {
      name: 'ngAfterContentInit()',
      description: 'Runs after projected content is initialized.',
      execution: 'Once'
    },
    {
      name: 'ngAfterContentChecked()',
      description: 'Runs after projected content is checked.',
      execution: 'During content checks'
    },
    {
      name: 'ngAfterViewInit()',
      description: 'Runs after the component view is initialized.',
      execution: 'Once'
    },
    {
      name: 'ngAfterViewChecked()',
      description: 'Runs after the component view is checked.',
      execution: 'During view checks'
    },
    {
      name: 'ngOnDestroy()',
      description: 'Releases resources before component destruction.',
      execution: 'Before destruction'
    }
  ];

  ngOnInit(): void {

    console.log('[Parent] ngOnInit: Loading student records');

    this.loadStudents();

  }

  loadStudents(): void {

    this.students = [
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

    this.currentIndex = 0;

    this.message =
      this.students.length + ' student records loaded successfully';

    console.log('[Parent] Student records loaded:', this.students);

  }

  get currentStudent(): StudentInfo {

    return this.students[this.currentIndex];

  }

  nextStudent(): void {

    this.currentIndex =
      (this.currentIndex + 1) % this.students.length;

    this.message =
      'Input changed to: ' + this.currentStudent.studentName;

    console.log('[Parent]', this.message);

  }

  previousStudent(): void {

    this.currentIndex =
      (this.currentIndex - 1 + this.students.length)
      % this.students.length;

    this.message =
      'Input changed to: ' + this.currentStudent.studentName;

    console.log('[Parent]', this.message);

  }

  increaseMarks(): void {

    const student = this.currentStudent;

    this.students[this.currentIndex] = {
      ...student,
      marks: Math.min(100, student.marks + 1)
    };

    this.message =
      'Student marks updated: ' + this.currentStudent.marks;

    console.log('[Parent]', this.message);

  }

  toggleChild(): void {

    this.showChild = !this.showChild;

    this.message = this.showChild
      ? 'Child component created'
      : 'Child component destroyed';

    console.log('[Parent]', this.message);

  }

}