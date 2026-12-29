import { Component, Input, Output, EventEmitter } from '@angular/core';
import { StudentInfo } from '../../models/student.model';

@Component({
  selector: 'app-child',
  standalone: true,
  imports: [],
  templateUrl: './child.html',
  styleUrl: './child.css'
})
export class Child {

  @Input({ required: true })
  student!: StudentInfo;

  @Output()
  studentSelected = new EventEmitter<StudentInfo>();

  selectStudent(): void {
    this.studentSelected.emit(this.student);
  }

}