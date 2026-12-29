import { Component, Input, Output, EventEmitter } from '@angular/core';
import { StudentInfo } from '../../models/student.model';

@Component({
  selector: 'app-student-card',
  standalone: true,
  imports: [],
  templateUrl: './student-card.html',
  styleUrl: './student-card.css'
})
export class StudentCard {

  @Input({ required: true })
  student!: StudentInfo;

  @Input()
  isSelected: boolean = false;

  @Output()
  studentSelected = new EventEmitter<StudentInfo>();

  selectStudent(): void {
    this.studentSelected.emit(this.student);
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

}