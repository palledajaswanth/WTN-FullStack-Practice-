import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { StudentService } from '../../services/student';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student.html',
  styleUrl: './student.css'
})
export class Student implements OnInit {

  pageTitle: string = 'Student Profile';

  studentId: number = 106;

  studentName: string = '';

  department: string = '';

  email: string = '';

  marks: number = 0;

  isRegistered: boolean = true;

  isEditing: boolean = false;

  message: string = '';

  constructor(private studentService: StudentService) {

  }

  ngOnInit(): void {

    this.loadStudent();

  }

  loadStudent(): void {

    const student = this.studentService.getStudentById(
      this.studentId
    );

    if (student) {

      this.studentName = student.studentName;
      this.department = student.department;
      this.email = student.email;
      this.marks = student.marks;

    } else {

      this.message = 'Student record not found in service.';

    }

  }

  getGrade(): string {

    if (this.marks >= 90) return 'A+';
    if (this.marks >= 80) return 'A';
    if (this.marks >= 70) return 'B';
    if (this.marks >= 60) return 'C';
    if (this.marks >= 40) return 'D';

    return 'F';

  }

  getResult(): string {

    return this.marks >= 40 ? 'PASS' : 'FAIL';

  }

  enableEditing(): void {

    this.loadStudent();

    this.isEditing = true;

    this.message = 'You can now edit your profile.';

  }

  increaseMarks(): void {

    this.marks = Math.min(100, this.marks + 1);

  }

  decreaseMarks(): void {

    this.marks = Math.max(0, this.marks - 1);

  }

  toggleRegistration(): void {

    this.isRegistered = !this.isRegistered;

  }

  saveProfile(): void {

    if (
      !this.studentName.trim() ||
      !this.department.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email.trim()) ||
      !Number.isFinite(this.marks) ||
      this.marks < 0 ||
      this.marks > 100
    ) {

      this.message = 'Please enter valid student details.';

      return;

    }

    const updated = this.studentService.updateStudent(
      this.studentId,
      {
        studentId: this.studentId,
        studentName: this.studentName.trim(),
        department: this.department,
        email: this.email.trim(),
        marks: this.marks
      }
    );

    if (updated) {

      this.isEditing = false;

      this.message = 'Profile saved successfully using StudentService.';

    } else {

      this.message = 'Student record not found.';

    }

  }

  resetProfile(): void {

    this.loadStudent();

    this.isEditing = false;

    this.isRegistered = true;

    this.message = 'Profile reloaded from StudentService.';

  }

}