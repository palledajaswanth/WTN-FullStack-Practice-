import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './student.html',
  styleUrl: './student.css'
})
export class Student {

  pageTitle: string = 'Student Profile';

  studentId: number = 101;
  studentName: string = 'Azaad';
  department: string = 'CSE';
  email: string = 'azaad@example.com';
  marks: number | null = 95;

  isRegistered: boolean = true;
  isEditing: boolean = false;

  message: string = '';

  getGrade(): string {
    if (this.marks === null || this.marks < 0 || this.marks > 100) {
      return 'Invalid Marks';
    }

    if (this.marks >= 90) {
      return 'A+';
    } else if (this.marks >= 80) {
      return 'A';
    } else if (this.marks >= 70) {
      return 'B';
    } else if (this.marks >= 60) {
      return 'C';
    } else if (this.marks >= 40) {
      return 'D';
    } else {
      return 'F';
    }
  }

  getResult(): string {
    if (this.marks === null || this.marks < 0 || this.marks > 100) {
      return 'INVALID';
    }

    return this.marks >= 40 ? 'PASS' : 'FAIL';
  }

  enableEditing(): void {
    this.isEditing = true;
    this.message = 'You can now edit student information';
  }

  increaseMarks(): void {
    if (this.marks !== null && this.marks < 100) {
      this.marks = Math.min(this.marks + 1, 100);
      this.message = 'Marks increased successfully';
    }
  }

  decreaseMarks(): void {
    if (this.marks !== null && this.marks > 0) {
      this.marks = Math.max(this.marks - 1, 0);
      this.message = 'Marks decreased successfully';
    }
  }

  toggleRegistration(): void {
    this.isRegistered = !this.isRegistered;

    this.message = this.isRegistered
      ? 'Student registration activated'
      : 'Student registration deactivated';
  }

  saveProfile(): void {
    if (
      !this.studentName.trim() ||
      !this.department.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email) ||
      this.marks === null ||
      !Number.isFinite(this.marks) ||
      this.marks < 0 ||
      this.marks > 100
    ) {
      this.message = 'Please enter valid student information';
      return;
    }

    this.isEditing = false;
    this.message = 'Student profile updated successfully';
  }

  resetProfile(): void {
    this.studentId = 101;
    this.studentName = 'Azaad';
    this.department = 'CSE';
    this.email = 'azaad@example.com';
    this.marks = 95;
    this.isRegistered = true;
    this.isEditing = false;

    this.message = 'Student profile reset successfully';
  }
}