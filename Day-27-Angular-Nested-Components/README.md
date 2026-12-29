\# Day 27 - Nested Components and Component Communication



\## Overview



This hands-on exercise demonstrates nested Angular components, parent-to-child communication, child-to-parent communication and reusable component development using a Student Management System.



The existing Angular application developed during previous exercises was enhanced with Parent, Child and reusable StudentCard components using Input, Output and EventEmitter.



\## Objectives



\- Understand nested Angular components.

\- Implement parent-to-child communication using @Input.

\- Implement child-to-parent communication using @Output.

\- Understand EventEmitter and custom events.

\- Create reusable StudentCard components.

\- Display multiple student records using reusable components.

\- Implement dynamic student selection.

\- Understand shared TypeScript interfaces.

\- Maintain a consistent component-based application structure.



\## Technologies Used



\- Angular

\- Angular CLI

\- TypeScript

\- HTML5

\- CSS3

\- Node.js

\- npm

\- Visual Studio Code

\- Git and GitHub



\## Exercises Implemented



\### Exercise 1 - Parent and Child Components



Created two standalone Angular components:



\- Parent Component

\- Child Component



The Parent component maintains student information and passes the currently selected input record to the Child component.



The Child component displays the received information and provides a button to send the student object back to the Parent component.



\### Exercise 2 - Parent-to-Child Communication



Implemented the @Input decorator to receive student information from the Parent component.



```typescript

@Input({ required: true })

student!: StudentInfo;

```



The Parent component passes student information through property binding.



```html

<app-child

&#x20;   \[student]="currentStudent">

</app-child>

```



The Child component automatically displays updated student information when the Parent component changes the current student.



Previous and Next Student buttons are provided to demonstrate dynamic input updates.



\### Exercise 3 - Child-to-Parent Communication



Implemented the @Output decorator and EventEmitter to send student information from the Child component to the Parent component.



```typescript

@Output()

studentSelected = new EventEmitter<StudentInfo>();

```



The Child component emits the student object when the selection button is clicked.



```typescript

selectStudent(): void {

&#x20;   this.studentSelected.emit(this.student);

}

```



The Parent component listens to the emitted event.



```html

<app-child

&#x20;   \[student]="currentStudent"

&#x20;   (studentSelected)="handleStudentSelection($event)">

</app-child>

```



The Parent component receives and processes the selected student.



```typescript

handleStudentSelection(student: StudentInfo): void {



&#x20;   this.selectedStudent = student;



&#x20;   this.message =

&#x20;       'Student selected successfully: ' + student.studentName;



&#x20;   console.log('Student received by Parent:', student);

}

```



The selected student information is displayed dynamically in the Parent component.



\### Exercise 4 - Reusable StudentCard Component



Created a reusable StudentCard component that accepts student information and selection status through input properties.



```typescript

@Input({ required: true })

student!: StudentInfo;



@Input()

isSelected: boolean = false;

```



The StudentCard component displays:



\- Student avatar.

\- Student ID.

\- Student name.

\- Department.

\- Email address.

\- Academic marks.

\- Grade.

\- Marks progress bar.

\- Pass or fail status.

\- Student selection button.

\- Dynamic selection highlighting.



Each card emits a student selection event using EventEmitter.



\### Exercise 5 - Display Multiple Student Cards



The Parent component uses modern Angular control flow to display multiple instances of the StudentCard component.



```html

@for (student of students; track student.studentId) {



&#x20;   <app-student-card

&#x20;       \[student]="student"

&#x20;       \[isSelected]="

&#x20;           selectedStudent?.studentId === student.studentId

&#x20;       "

&#x20;       (studentSelected)="handleStudentSelection($event)">

&#x20;   </app-student-card>



}

```



The same reusable component displays seven different student records.



Selecting a card updates the Parent component and highlights the selected card.



\## Student Data Model



A shared TypeScript interface defines the structure of student information.



```typescript

export interface StudentInfo {

&#x20;   studentId: number;

&#x20;   studentName: string;

&#x20;   department: string;

&#x20;   email: string;

&#x20;   marks: number;

}

```



The interface is shared between the Parent, Child and StudentCard components.



\## Student Navigation



Implemented circular student navigation using array indexes and the modulo operator.



\### Next Student



```typescript

nextStudent(): void {



&#x20;   this.currentIndex =

&#x20;       (this.currentIndex + 1) % this.students.length;

}

```



\### Previous Student



```typescript

previousStudent(): void {



&#x20;   this.currentIndex =

&#x20;       (this.currentIndex - 1 + this.students.length)

&#x20;       % this.students.length;

}

```



Navigation wraps around when the first or last student is reached.



\## Application Architecture



```mermaid

flowchart TD

&#x20;   A\[Root App Component]

&#x20;   A --> B\[Header Component]

&#x20;   A --> C\[Home Component]

&#x20;   A --> D\[Student Profile Component]

&#x20;   A --> E\[Student List Component]

&#x20;   A --> F\[Directives Demo Component]

&#x20;   A --> G\[Parent Component]

&#x20;   A --> H\[Footer Component]



&#x20;   G --> I\[Student Records Array]

&#x20;   G -->|Input Student Data| J\[Child Component]

&#x20;   J -->|Output EventEmitter| G



&#x20;   G -->|Input Student Data| K\[Reusable Student Cards]

&#x20;   K -->|Student Selection Event| G



&#x20;   G --> L\[Selected Student Details]

```



\## Component Communication Flow



```mermaid

sequenceDiagram

&#x20;   participant P as Parent Component

&#x20;   participant C as Child Component

&#x20;   participant S as StudentCard Component



&#x20;   P->>C: Pass student using Input

&#x20;   C->>C: Display student information

&#x20;   C->>P: Emit studentSelected event

&#x20;   P->>P: Update selected student details



&#x20;   P->>S: Pass student and selection status

&#x20;   S->>P: Emit selected student

&#x20;   P->>S: Update selection status

```



\## Components and Responsibilities



| Component | Responsibility |

|---|---|

| App | Integrates all application components |

| Header | Displays application header |

| Home | Displays application introduction |

| Student | Demonstrates student profile and data binding |

| StudentList | Displays student records, directives and pipes |

| DirectivesDemo | Demonstrates traditional and modern Angular directives |

| Parent | Maintains student records and handles selection events |

| Child | Receives and emits student information |

| StudentCard | Displays reusable student cards |

| Footer | Displays application footer |



\## Sample Student Records



| Student ID | Name | Department | Marks | Grade | Result |

|---|---|---|---:|---|---|

| 101 | Rahul | CSE | 95 | A+ | PASS |

| 102 | Priya | ECE | 89 | A | PASS |

| 103 | Arjun | CSE | 92 | A+ | PASS |

| 104 | Sneha | IT | 87 | A | PASS |

| 105 | Karthik | CSE | 96 | A+ | PASS |

| 106 | Azaad | CSE | 98 | A+ | PASS |

| 107 | Varun | EEE | 35 | F | FAIL |



\## Angular Concepts Implemented



| Concept | Purpose |

|---|---|

| Nested Components | Organizes components within parent components |

| Input Decorator | Receives data from parent components |

| Output Decorator | Exposes custom component events |

| EventEmitter | Emits data to parent components |

| Property Binding | Passes values to component properties |

| Event Binding | Handles component events |

| $event | Provides emitted event data |

| Component Reusability | Reuses the same component with different data |

| @for | Dynamically renders student cards |

| @if | Conditionally displays selected student details |

| Class Binding | Highlights selected student cards |

| Style Binding | Dynamically displays marks progress bars |

| TypeScript Interface | Defines a shared student data structure |



\## Project Structure



```text

Day-27-Nested-Components-and-Component-Communication/

├── src/

│   ├── app/

│   │   ├── components/

│   │   │   ├── header/

│   │   │   ├── footer/

│   │   │   ├── home/

│   │   │   ├── student/

│   │   │   ├── student-list/

│   │   │   ├── directives-demo/

│   │   │   ├── parent/

│   │   │   │   ├── parent.ts

│   │   │   │   ├── parent.html

│   │   │   │   └── parent.css

│   │   │   ├── child/

│   │   │   │   ├── child.ts

│   │   │   │   ├── child.html

│   │   │   │   └── child.css

│   │   │   └── student-card/

│   │   │       ├── student-card.ts

│   │   │       ├── student-card.html

│   │   │       └── student-card.css

│   │   ├── models/

│   │   │   └── student.model.ts

│   │   ├── app.ts

│   │   ├── app.html

│   │   ├── app.css

│   │   ├── app.config.ts

│   │   └── app.routes.ts

│   ├── main.ts

│   ├── index.html

│   └── styles.css

├── public/

├── screenshots/

├── angular.json

├── package.json

├── package-lock.json

├── tsconfig.json

├── tsconfig.app.json

├── tsconfig.spec.json

├── .gitignore

└── README.md

```



\## Files Created and Modified



| File | Description |

|---|---|

| student.model.ts | Shared student interface |

| parent.ts | Student records, navigation and event handling |

| parent.html | Nested component integration and selected student details |

| parent.css | Parent component layout and styling |

| child.ts | Input, Output and EventEmitter implementation |

| child.html | Received student information |

| child.css | Child component styling |

| student-card.ts | Reusable student card logic |

| student-card.html | Student information and selection interface |

| student-card.css | Student card styling and selection highlighting |

| app.ts | Parent component import and integration |

| app.html | Root component composition |



\## Execution Procedure



\### Step 1 - Install Dependencies



```bash

npm install

```



\### Step 2 - Start Angular Development Server



```bash

npx ng serve -o

```



\### Step 3 - Open Application



http://localhost:4200



Scroll down to the Component Communication and Reusable Student Cards sections.



\## Production Build



```bash

npx ng build

```



The production application bundle is generated inside the dist directory.



\## Testing Scenarios



| Test Case | Expected Result |

|---|---|

| Open application | Parent and Child components displayed |

| Initial student | Rahul displayed in both components |

| Click Next Student | Priya displayed in both components |

| Click Previous Student | Previous student displayed |

| Navigate beyond last student | First student displayed |

| Navigate before first student | Last student displayed |

| Send Student to Parent | Selected student details displayed |

| Inspect browser console | Emitted student object displayed |

| Display student cards | Seven reusable cards displayed |

| Select Azaad | Azaad information displayed in Parent |

| Select another student | Selection highlighting updated |

| Select an already selected card | Selection button disabled |

| Clear Selection | Selected details and highlighting removed |

| View Varun | Red FAIL status displayed |

| View passing students | Green PASS status displayed |

| Resize browser | Responsive component layout displayed |

| Production build | Application bundle generated |



\## Expected Console Output



```text

Student received by Parent:

{

&#x20;   studentId: 106,

&#x20;   studentName: "Azaad",

&#x20;   department: "CSE",

&#x20;   email: "azaad@example.com",

&#x20;   marks: 98

}

```



\## Development Practices



\- Maintained all Angular components inside the components directory.

\- Used standalone Angular components.

\- Used a shared TypeScript interface for type safety.

\- Maintained separate TypeScript, HTML and CSS files.

\- Preserved functionality from previous exercises.

\- Implemented reusable components instead of duplicating templates.

\- Used typed EventEmitter instances.

\- Implemented responsive layouts using normal CSS.

\- Escaped literal @ characters in template headings using the HTML entity to avoid Angular NG5002 compilation errors.



\## Limitations



\- Student information is maintained in a local TypeScript array.

\- Student data is not yet shared through an Angular service.

\- Existing Student Profile, Student List and Parent components maintain independent student information.

\- Student selection is not persisted after refreshing the application.

\- Academic grade thresholds are illustrative.

\- Backend REST API integration will be implemented in subsequent exercises.



\## Screenshots



Application execution screenshots are available in the screenshots directory.



The screenshots demonstrate parent-to-child communication, child-to-parent communication, EventEmitter execution, reusable student cards, dynamic selection and production build verification.



\## Result



Nested Angular components, Input and Output decorators, EventEmitter and reusable StudentCard components were implemented through a Student Management System.



The application demonstrates parent-to-child data transfer, child-to-parent event communication, dynamic student navigation, multiple reusable student cards and selected student information.



\## Author



Shaik Abdul Kalam Azaad



Wipro TalentNext - Full Stack Development

