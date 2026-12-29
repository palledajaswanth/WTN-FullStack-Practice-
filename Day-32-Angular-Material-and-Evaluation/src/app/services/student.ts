import { Injectable, signal } from '@angular/core';
import { StudentInfo } from '../models/student.model';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private students = signal<StudentInfo[]>([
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
  ]);

  getStudents(): StudentInfo[] {

    return this.students().map(student => ({ ...student }));

  }

  getStudentById(id: number): StudentInfo | undefined {

    const student = this.students().find(
      student => student.studentId === id
    );

    return student ? { ...student } : undefined;

  }

  addStudent(student: StudentInfo): boolean {

    if (this.getStudentById(student.studentId)) {
      return false;
    }

    this.students.update(students => [
      ...students,
      { ...student }
    ]);

    console.log('Student added:', student);

    return true;

  }

  updateStudent(
    id: number,
    updatedStudent: StudentInfo
  ): boolean {

    if (!this.getStudentById(id)) {
      return false;
    }

    this.students.update(students =>
      students.map(student =>
        student.studentId === id
          ? { ...updatedStudent, studentId: id }
          : student
      )
    );

    console.log('Student updated:', updatedStudent);

    return true;

  }

  deleteStudent(id: number): boolean {

    if (!this.getStudentById(id)) {
      return false;
    }

    this.students.update(students =>
      students.filter(student => student.studentId !== id)
    );

    console.log('Student deleted:', id);

    return true;

  }

}