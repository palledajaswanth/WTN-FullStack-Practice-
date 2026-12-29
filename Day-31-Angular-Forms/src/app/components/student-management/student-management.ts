import { Component, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { StudentService } from '../../services/student';
import { StudentInfo } from '../../models/student.model';

@Component({
  selector: 'app-student-management',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './student-management.html',
  styleUrl: './student-management.css'
})
export class StudentManagement {

  departments = [
    'CSE',
    'ECE',
    'IT',
    'EEE',
    'MECH',
    'CIVIL'
  ];

  form: StudentInfo = this.emptyStudent();

  searchText: string = '';

  searchId: number | null = null;

  foundStudent: StudentInfo | null = null;

  isEditing: boolean = false;

  message: string = '';

  isError: boolean = false;

  students = computed(() =>
    this.studentService.getStudents()
  );

  totalStudents = computed(() =>
    this.students().length
  );

  passedStudents = computed(() =>
    this.students().filter(student => student.marks >= 40).length
  );

  failedStudents = computed(() =>
    this.students().filter(student => student.marks < 40).length
  );

  constructor(private studentService: StudentService) {

    console.log('StudentService injected successfully');

  }

  emptyStudent(): StudentInfo {

    return {
      studentId: 0,
      studentName: '',
      department: '',
      email: '',
      marks: 0
    };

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

  validateStudent(): boolean {

    if (
      !Number.isInteger(this.form.studentId) ||
      this.form.studentId <= 0
    ) {

      this.showMessage('Enter a valid positive Student ID.', true);
      return false;

    }

    if (!this.form.studentName.trim()) {

      this.showMessage('Student name is required.', true);
      return false;

    }

    if (!this.departments.includes(this.form.department)) {

      this.showMessage('Select a valid department.', true);
      return false;

    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(this.form.email.trim())) {

      this.showMessage('Enter a valid email address.', true);
      return false;

    }

    if (
      !Number.isFinite(this.form.marks) ||
      this.form.marks < 0 ||
      this.form.marks > 100
    ) {

      this.showMessage('Marks must be between 0 and 100.', true);
      return false;

    }

    return true;

  }

  saveStudent(): void {

    if (!this.validateStudent()) {
      return;
    }

    const student: StudentInfo = {
      ...this.form,
      studentName: this.form.studentName.trim(),
      email: this.form.email.trim()
    };

    if (this.isEditing) {

      const updated = this.studentService.updateStudent(
        student.studentId,
        student
      );

      if (updated) {

        this.showMessage('Student updated successfully.', false);
        this.resetForm();

      } else {

        this.showMessage('Student not found.', true);

      }

    } else {

      const added = this.studentService.addStudent(student);

      if (added) {

        this.showMessage('Student added successfully.', false);
        this.resetForm();

      } else {

        this.showMessage('Student ID already exists.', true);

      }

    }

    this.refreshFoundStudent();

  }

  editStudent(id: number): void {

    const student = this.studentService.getStudentById(id);

    if (student) {

      this.form = { ...student };

      this.isEditing = true;

      this.showMessage(
        'Editing student: ' + student.studentName,
        false
      );

    }

  }

  deleteStudent(id: number): void {

    const student = this.studentService.getStudentById(id);

    if (!student) {

      this.showMessage('Student not found.', true);
      return;

    }

    const confirmed = confirm(
      'Delete student ' + student.studentName + '?'
    );

    if (!confirmed) {
      return;
    }

    const deleted = this.studentService.deleteStudent(id);

    if (deleted) {

      this.showMessage('Student deleted successfully.', false);

      if (this.isEditing && this.form.studentId === id) {
        this.resetForm();
      }

      this.refreshFoundStudent();

    }

  }

  findStudent(): void {

    if (
      this.searchId === null ||
      !Number.isInteger(this.searchId) ||
      this.searchId <= 0
    ) {

      this.foundStudent = null;

      this.showMessage('Enter a valid Student ID.', true);

      return;

    }

    const student = this.studentService.getStudentById(
      this.searchId
    );

    if (student) {

      this.foundStudent = student;

      this.showMessage('Student found successfully.', false);

    } else {

      this.foundStudent = null;

      this.showMessage('Student not found.', true);

    }

  }

  refreshFoundStudent(): void {

    if (this.foundStudent) {

      this.foundStudent =
        this.studentService.getStudentById(
          this.foundStudent.studentId
        ) ?? null;

    }

  }

  clearSearch(): void {

    this.searchId = null;
    this.foundStudent = null;
    this.searchText = '';
    this.message = '';

  }

  resetForm(): void {

    this.form = this.emptyStudent();

    this.isEditing = false;

  }

  showMessage(message: string, error: boolean): void {

    this.message = message;

    this.isError = error;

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