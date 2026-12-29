\# Day 26 - Angular Directives and Pipes



\## Overview



This hands-on exercise demonstrates Angular structural directives, modern control flow, attribute directives and built-in pipes through a Student Management System.



The existing Angular application developed during Day 24 and Day 25 was enhanced with a dynamic Student Records section, department filtering, student search, academic statistics and traditional versus modern directive demonstrations.



\## Objectives



\- Understand Angular directives.

\- Implement modern Angular control flow.

\- Understand traditional structural directives.

\- Implement ngClass and ngStyle.

\- Implement Angular built-in pipes.

\- Create a dynamic Student List.

\- Implement department filtering and student search.

\- Understand conditional rendering and dynamic styling.

\- Identify and resolve Angular compilation and component integration errors.



\## Technologies Used



\- Angular

\- Angular CLI

\- TypeScript

\- HTML5

\- CSS3

\- Angular CommonModule

\- Angular FormsModule

\- Node.js

\- npm

\- Visual Studio Code

\- Git and GitHub



\## Exercises Implemented



\### Exercise 1 - Modern Angular Control Flow



Implemented @if, @for and @switch control flow blocks.



\#### Conditional Rendering



```html

@if (showStudents) {

&#x20;   <p>Student records are visible.</p>

} @else {

&#x20;   <p>Student records are hidden.</p>

}

```



\#### List Rendering



```html

@for (student of filteredStudents; track student.studentId) {

&#x20;   <p>{{ student.studentName }}</p>

} @empty {

&#x20;   <p>No students found</p>

}

```



\#### Multiple Conditional Cases



```html

@switch (selectedDepartment) {

&#x20;   @case ('CSE') {

&#x20;       <p>Computer Science and Engineering</p>

&#x20;   }

&#x20;   @case ('ECE') {

&#x20;       <p>Electronics and Communication Engineering</p>

&#x20;   }

&#x20;   @default {

&#x20;       <p>Other Department</p>

&#x20;   }

}

```



\### Exercise 2 - Traditional Structural Directives



Implemented traditional structural directives and compared their behavior with modern Angular control flow.



```html

<p \*ngIf="showDetails">

&#x20;   Student Name: {{ studentName }}

</p>

```



```html

<li \*ngFor="let subject of subjects">

&#x20;   {{ subject }}

</li>

```



```html

<div \[ngSwitch]="selectedDepartment">

&#x20;   <p \*ngSwitchCase="'CSE'">Computer Science</p>

&#x20;   <p \*ngSwitchCase="'ECE'">Electronics</p>

&#x20;   <p \*ngSwitchDefault>Other Department</p>

</div>

```



Traditional directives are demonstrated for educational purposes. Modern control flow is preferred for subsequent development.



\### Exercise 3 - Attribute Directives



\#### ngClass



Dynamically applies CSS classes based on student marks and registration status.



```html

<span \[ngClass]="{

&#x20;   'pass': student.marks >= 40,

&#x20;   'fail': student.marks < 40

}">

&#x20;   {{ student.marks >= 40 ? 'PASS' : 'FAIL' }}

</span>

```



\#### ngStyle



Dynamically changes progress bar width and background color according to student marks.



```html

<div \[ngStyle]="{

&#x20;   'width': student.marks + '%',

&#x20;   'background-color':

&#x20;       student.marks >= 40 ? '#16a34a' : '#dc2626'

}">

</div>

```



\### Exercise 4 - Angular Built-in Pipes



Implemented five built-in Angular pipes.



| Pipe | Template Syntax | Purpose |

|---|---|---|

| UpperCasePipe | uppercase | Converts names to uppercase |

| LowerCasePipe | lowercase | Converts emails to lowercase |

| DatePipe | date | Formats joining dates |

| CurrencyPipe | currency | Formats student fees |

| DecimalPipe | number | Formats numeric values |



```html

{{ student.studentName | uppercase }}



{{ student.email | lowercase }}



{{ student.joiningDate | date:'dd MMM yyyy' }}



{{ student.fees | currency:'INR':'symbol':'1.2-2' }}



{{ averageMarks | number:'1.2-2' }}

```



\### Exercise 5 - Student List with Department Filtering



Developed a Student Records component containing:



\- Student information table.

\- Department filtering.

\- Search by student ID, name and email.

\- Total student count.

\- Passed and failed student counts.

\- Average marks calculation.

\- Grade calculation.

\- Dynamic marks progress bars.

\- Registration status management.

\- Show and hide student records.

\- Reset filters.

\- Empty result handling.



\## Student Data Model



```typescript

interface StudentRecord {

&#x20;   studentId: number;

&#x20;   studentName: string;

&#x20;   department: string;

&#x20;   email: string;

&#x20;   marks: number;

&#x20;   fees: number;

&#x20;   joiningDate: Date;

&#x20;   isRegistered: boolean;

}

```



\## Student Filtering Logic



```typescript

get filteredStudents(): StudentRecord\[] {



&#x20;   const search = this.searchText.trim().toLowerCase();



&#x20;   return this.students.filter(student => {



&#x20;       const departmentMatch =

&#x20;           this.selectedDepartment === 'All' ||

&#x20;           student.department === this.selectedDepartment;



&#x20;       const searchMatch =

&#x20;           student.studentName.toLowerCase().includes(search) ||

&#x20;           student.studentId.toString().includes(search) ||

&#x20;           student.email.toLowerCase().includes(search);



&#x20;       return departmentMatch \&\& searchMatch;

&#x20;   });

}

```



\## Application Architecture



```mermaid

flowchart TD

&#x20;   A\[Root App Component]

&#x20;   A --> B\[Header Component]

&#x20;   A --> C\[Home Component]

&#x20;   A --> D\[Student Profile Component]

&#x20;   A --> E\[Student List Component]

&#x20;   A --> F\[Directives Demo Component]

&#x20;   A --> G\[Footer Component]

&#x20;   E --> H\[Student Records Array]

&#x20;   E --> I\[Department and Search Filters]

&#x20;   E --> J\[Academic Statistics]

&#x20;   E --> K\[Attribute Directives and Pipes]

&#x20;   F --> L\[Traditional Structural Directives]

&#x20;   F --> M\[Modern Control Flow]

```



\## Traditional vs Modern Angular Syntax



| Traditional | Modern | Purpose |

|---|---|---|

| \*ngIf | @if | Conditional rendering |

| \*ngFor | @for | List rendering |

| ngSwitch | @switch | Multiple conditional cases |

| \*ngSwitchCase | @case | Matching case |

| \*ngSwitchDefault | @default | Default case |

| ng-template with else | @else | Alternative content |



\## Angular Modules Used



\### CommonModule



Provides common Angular directives and built-in pipes, including ngClass, ngStyle and traditional structural directives in supported Angular versions.



\### FormsModule



Provides ngModel for two-way data binding in department selection and student search.



\## Student Statistics



| Statistic | Value |

|---|---:|

| Total Students | 7 |

| Passed Students | 6 |

| Failed Students | 1 |

| Average Marks | 84.57 |



\## Department Distribution



| Department | Students |

|---|---:|

| CSE | 4 |

| ECE | 1 |

| IT | 1 |

| EEE | 1 |

| MECH | 0 |

| CIVIL | 0 |



\## Project Structure



```text

Day-26-Angular-Directives-and-Pipes/

├── src/

│   ├── app/

│   │   ├── components/

│   │   │   ├── header/

│   │   │   ├── footer/

│   │   │   ├── home/

│   │   │   ├── student/

│   │   │   ├── student-list/

│   │   │   │   ├── student-list.ts

│   │   │   │   ├── student-list.html

│   │   │   │   └── student-list.css

│   │   │   └── directives-demo/

│   │   │       ├── directives-demo.ts

│   │   │       ├── directives-demo.html

│   │   │       └── directives-demo.css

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

| student-list.ts | Student data, filtering and statistics |

| student-list.html | Control flow, directives and pipes |

| student-list.css | Student table and responsive styling |

| directives-demo.ts | Traditional and modern directive demonstration logic |

| directives-demo.html | Directive comparison templates |

| directives-demo.css | Demonstration component styling |

| app.ts | Component imports and integration |

| app.html | Root component composition |



\## Troubleshooting and Debugging



\### Issue 1 - Angular NG5002 Compilation Error



Angular interpreted plain-text @if, @for and @switch headings as control flow blocks.



Solution:



```html

<h4>Modern: \&#64;if</h4>

<h4>Modern: \&#64;for</h4>

<h4>Modern: \&#64;switch</h4>

```



The HTML entity was used only for displaying literal @ characters. Actual Angular control flow syntax was retained.



\### Issue 2 - Default Component Templates Displayed



The application displayed:



```text

student-list works!

directives-demo works!

```



Root Cause:



Duplicate components existed directly under src/app and inside src/app/components. The root component imported the generated default components instead of the updated components.



Solution:



\- Identified duplicate component files using CMD.

\- Verified component imports in app.ts.

\- Copied the completed component code into src/app/components.

\- Consolidated the components into a consistent folder structure.

\- Removed redundant component folders after verification.

\- Rebuilt the Angular application.



\### Debugging Commands



```cmd

dir /s /b src\\app\\student-list.html



dir /s /b src\\app\\directives-demo.html



findstr /S /N /C:"student-list works!" /C:"directives-demo works!" src\\\*.html src\\\*.ts



ng cache clean



ng build

```



\## Execution Procedure



Install dependencies:



```bash

npm install

```



Start the Angular development server:



```bash

npx ng serve -o

```



Open the application:



http://localhost:4200



\## Production Build



```bash

npx ng build

```



The production application bundle is generated inside the dist directory.



\## Testing Scenarios



| Test Case | Expected Result |

|---|---|

| Open application | Previous components and Student Records displayed |

| Select All departments | Seven students displayed |

| Select CSE | Four students displayed |

| Select ECE | One student displayed |

| Select IT | One student displayed |

| Select MECH | No students found |

| Search Azaad | Student 106 displayed |

| Search 103 | Arjun displayed |

| Search invalid name | No students found |

| Reset filters | All students displayed |

| Hide Students | Student table removed |

| Show Students | Student table displayed |

| Marks below 40 | Red FAIL status |

| Marks at least 40 | Green PASS status |

| Toggle registration | Registration status updated |

| UpperCasePipe | Uppercase student names |

| LowerCasePipe | Lowercase email addresses |

| CurrencyPipe | Formatted INR fees |

| DatePipe | Formatted joining dates |

| DecimalPipe | Two decimal places |

| Traditional and modern ngIf | Equivalent conditional output |

| Traditional and modern ngFor | Equivalent subject lists |

| Traditional and modern ngSwitch | Equivalent department output |

| Production build | Application bundle generated |



\## Concepts Covered



\- Standalone Angular Components

\- Structural Directives

\- Attribute Directives

\- Modern Angular Control Flow

\- Conditional Rendering

\- List Rendering

\- ngClass

\- ngStyle

\- Angular Built-in Pipes

\- CommonModule

\- FormsModule

\- Two-Way Data Binding

\- TypeScript Interfaces

\- Array Filtering

\- Array Reduce

\- Dynamic CSS Styling

\- Component Integration

\- Angular Debugging



\## Limitations



\- Student records are maintained locally in a TypeScript array.

\- Changes are not persisted in a database.

\- Student Profile and Student List maintain independent data.

\- Statistics represent the complete student array rather than filtered results.

\- Student fees, joining dates and grade thresholds are illustrative.

\- Traditional directive availability depends on the installed Angular version.

\- Shared services and backend integration will be introduced in subsequent exercises.



\## Screenshots



Application execution screenshots are available in the screenshots directory.



\## Result



Angular modern control flow, traditional structural directives, attribute directives and built-in pipes were implemented through a dynamic Student Records component with department filtering, student search, academic statistics and registration management.



Angular template compilation and duplicate component integration issues were also identified and resolved.



\## Author



Shaik Abdul Kalam Azaad



Wipro TalentNext - Full Stack Development

