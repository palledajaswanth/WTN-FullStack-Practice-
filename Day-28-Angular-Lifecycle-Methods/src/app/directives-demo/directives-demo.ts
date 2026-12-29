import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-directives-demo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './directives-demo.html',
  styleUrl: './directives-demo.css'
})
export class DirectivesDemo {

  showDetails: boolean = true;

  studentName: string = 'Azaad';

  selectedDepartment: string = 'CSE';

  subjects: string[] = [
    'Java Programming',
    'Database Management',
    'Angular',
    'Spring Boot',
    'Computer Networks'
  ];

  toggleDetails(): void {
    this.showDetails = !this.showDetails;
  }
}