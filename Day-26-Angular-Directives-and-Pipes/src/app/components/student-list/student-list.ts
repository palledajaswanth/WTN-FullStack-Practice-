import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface StudentRecord {
  studentId: number;
  studentName: string;
  department: string;
  email: string;
  marks: number;
  fees: number;
  joiningDate: Date;
  isRegistered: boolean;
}

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList {

  selectedDepartment: string = 'All';
  searchText: string = '';
  showStudents: boolean = true;

  departments: string[] = [
    'All', 'CSE', 'ECE', 'IT', 'EEE', 'MECH', 'CIVIL'
  ];

  students: StudentRecord[] = [
    {
      studentId: 101,
      studentName: 'Rahul',
      department: 'CSE',
      email: 'Rahul@example.com',
      marks: 95,
      fees: 125000,
      joiningDate: new Date(2024, 6, 15),
      isRegistered: true
    },
    {
      studentId: 102,
      studentName: 'Priya',
      department: 'ECE',
      email: 'Priya@example.com',
      marks: 89,
      fees: 115000,
      joiningDate: new Date(2024, 6, 16),
      isRegistered: true
    },
    {
      studentId: 103,
      studentName: 'Arjun',
      department: 'CSE',
      email: 'Arjun@example.com',
      marks: 92,
      fees: 125000,
      joiningDate: new Date(2024, 6, 17),
      isRegistered: true
    },
    {
      studentId: 104,
      studentName: 'Sneha',
      department: 'IT',
      email: 'Sneha@example.com',
      marks: 87,
      fees: 120000,
      joiningDate: new Date(2024, 6, 18),
      isRegistered: true
    },
    {
      studentId: 105,
      studentName: 'Karthik',
      department: 'CSE',
      email: 'Karthik@example.com',
      marks: 96,
      fees: 125000,
      joiningDate: new Date(2024, 6, 19),
      isRegistered: true
    },
    {
      studentId: 106,
      studentName: 'Azaad',
      department: 'CSE',
      email: 'Azaad@example.com',
      marks: 98,
      fees: 125000,
      joiningDate: new Date(2024, 6, 20),
      isRegistered: true
    },
    {
      studentId: 107,
      studentName: 'Varun',
      department: 'EEE',
      email: 'Varun@example.com',
      marks: 35,
      fees: 110000,
      joiningDate: new Date(2024, 6, 21),
      isRegistered: false
    }
  ];

  get filteredStudents(): StudentRecord[] {

    const search = this.searchText.trim().toLowerCase();

    return this.students.filter(student => {

      const departmentMatch =
        this.selectedDepartment === 'All' ||
        student.department === this.selectedDepartment;

      const searchMatch =
        student.studentName.toLowerCase().includes(search) ||
        student.studentId.toString().includes(search) ||
        student.email.toLowerCase().includes(search);

      return departmentMatch && searchMatch;

    });
  }

  get totalStudents(): number {
    return this.students.length;
  }

  get passedStudents(): number {
    return this.students.filter(student => student.marks >= 40).length;
  }

  get failedStudents(): number {
    return this.students.filter(student => student.marks < 40).length;
  }

  get averageMarks(): number {

    if (this.students.length === 0) {
      return 0;
    }

    const total = this.students.reduce(
      (sum, student) => sum + student.marks, 0
    );

    return total / this.students.length;
  }

  getGrade(marks: number): string {

    if (marks >= 90) {
      return 'A+';
    } else if (marks >= 80) {
      return 'A';
    } else if (marks >= 70) {
      return 'B';
    } else if (marks >= 60) {
      return 'C';
    } else if (marks >= 40) {
      return 'D';
    } else {
      return 'F';
    }
  }

  toggleStudents(): void {
    this.showStudents = !this.showStudents;
  }

  resetFilters(): void {
    this.selectedDepartment = 'All';
    this.searchText = '';
  }

  toggleRegistration(student: StudentRecord): void {
    student.isRegistered = !student.isRegistered;
  }
}