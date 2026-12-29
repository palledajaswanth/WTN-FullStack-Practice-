\# Day 32 - Angular Material and Final Evaluation



\## Overview



This hands-on exercise demonstrates Angular Material integration through a full-stack Student Management System.



The existing Angular application developed throughout the previous hands-on sessions was enhanced with a Material-based dashboard, sidebar navigation, sortable student records, pagination, search functionality, registration and editing forms, and confirmation dialogs.



The application integrates with Spring Boot REST APIs and MySQL to provide persistent CRUD operations.



This exercise represents the final Angular mini-project of the Wipro TalentNext Full Stack Development hands-on practice.



\## Objectives



\- Install and configure Angular Material.

\- Understand Material Design components.

\- Implement MatToolbar and MatSidenav.

\- Display student records using MatTable.

\- Implement pagination using MatPaginator.

\- Implement column sorting using MatSort.

\- Implement MatFormField and MatInput.

\- Implement Material action buttons using MatButton.

\- Implement confirmation dialogs using MatDialog.

\- Develop a Student Management Dashboard.

\- Integrate all CRUD REST APIs.

\- Implement dynamic dashboard statistics.

\- Implement form validation and error handling.

\- Preserve previously developed Angular exercises.

\- Complete the Angular mini-project.



\## Technologies Used



\### Frontend



\- Angular

\- Angular CLI

\- Angular Material

\- Angular CDK

\- TypeScript

\- Angular Router

\- Angular HttpClient

\- Reactive Forms

\- Angular Signals

\- RxJS Observables

\- HTML5

\- CSS3

\- Node.js

\- npm



\### Backend



\- Java 21

\- Spring Boot

\- Spring Web

\- Spring Data JPA

\- Hibernate

\- Maven

\- MySQL



\### Development Tools



\- Visual Studio Code

\- Spring Tool Suite

\- MySQL Workbench

\- Postman

\- Browser Developer Tools

\- Git and GitHub



\## Application Architecture



```mermaid

flowchart TD

&#x20;   A\[Angular Material Application]

&#x20;   B\[Dashboard]

&#x20;   C\[Registration and Editing Form]

&#x20;   D\[Delete Confirmation Dialog]

&#x20;   E\[StudentApiService]

&#x20;   F\[Angular HttpClient]

&#x20;   G\[Angular Development Proxy]

&#x20;   H\[Spring Boot REST Controller]

&#x20;   I\[Student Service]

&#x20;   J\[Student Repository]

&#x20;   K\[(MySQL Database)]



&#x20;   A --> B

&#x20;   A --> C

&#x20;   B --> D

&#x20;   B --> E

&#x20;   C --> E

&#x20;   D --> B

&#x20;   E --> F

&#x20;   F --> G

&#x20;   G --> H

&#x20;   H --> I

&#x20;   I --> J

&#x20;   J --> K

```



\## Exercises Implemented



\### Exercise 1 - Install Angular Material



Angular Material was installed in the existing Angular application using Angular CLI.



```bash

ng add @angular/material

```



The installation configures the required Angular Material dependencies and application theme.



The installed packages can be verified using:



```bash

npm list @angular/core @angular/material @angular/cdk

```



Angular Material provides reusable UI components that follow Material Design principles.



Angular CDK provides foundational functionality for accessible and interactive UI components.



\### Exercise 2 - Implement Angular Material Components



The following nine required Angular Material components are implemented.



| Component | Module | Purpose |

|---|---|---|

| MatToolbar | MatToolbarModule | Application header |

| MatSidenav | MatSidenavModule | Sidebar navigation |

| MatTable | MatTableModule | Student records table |

| MatPaginator | MatPaginatorModule | Record pagination |

| MatSort | MatSortModule | Column sorting |

| MatFormField | MatFormFieldModule | Material form containers |

| MatInput | MatInputModule | Material input controls |

| MatButton | MatButtonModule | Navigation and action buttons |

| MatDialog | MatDialogModule | Delete confirmation dialog |



MatSelectModule is additionally used for department selection.



\### MatToolbar



MatToolbar is used to create the application header.



```html

<mat-toolbar class="toolbar">



&#x20;   <button mat-button

&#x20;       (click)="sidenav.toggle()">



&#x20;       ☰



&#x20;   </button>



&#x20;   <div class="brand">



&#x20;       Student Management System



&#x20;   </div>



</mat-toolbar>

```



The toolbar displays the application title and provides a button to toggle sidebar navigation.



\### MatSidenav



MatSidenav provides structured navigation between application pages.



```html

<mat-sidenav-container>



&#x20;   <mat-sidenav

&#x20;       #sidenav

&#x20;       mode="side"

&#x20;       opened>



&#x20;       <a mat-button

&#x20;           routerLink="/dashboard">



&#x20;           Dashboard



&#x20;       </a>



&#x20;   </mat-sidenav>



&#x20;   <mat-sidenav-content>



&#x20;       <router-outlet></router-outlet>



&#x20;   </mat-sidenav-content>



</mat-sidenav-container>

```



The sidebar provides access to:



\- Dashboard

\- Student Records

\- Register Student

\- Template-Driven Form

\- Reactive Form

\- Previous Angular Exercises



\### MatTable



MatTable displays student records retrieved from the backend REST API.



```typescript

dataSource = new MatTableDataSource<StudentInfo>(\[]);

```



The displayed columns are defined inside the dashboard component.



```typescript

displayedColumns: string\[] = \[



&#x20;   'studentId',

&#x20;   'studentName',

&#x20;   'department',

&#x20;   'email',

&#x20;   'marks',

&#x20;   'result',

&#x20;   'actions'



];

```



The data source is connected to the Material table.



```html

<table mat-table

&#x20;   \[dataSource]="dataSource"

&#x20;   matSort>



</table>

```



Each student record contains academic information and actions for viewing, editing and deleting the student.



\### MatPaginator



MatPaginator divides student records into multiple pages.



```typescript

@ViewChild(MatPaginator)

set paginator(value: MatPaginator) {



&#x20;   this.dataSource.paginator = value;



}

```



```html

<mat-paginator

&#x20;   \[pageSize]="5"

&#x20;   \[pageSizeOptions]="\[5, 10, 20]"

&#x20;   showFirstLastButtons>



</mat-paginator>

```



Users can change the number of records displayed per page and navigate between pages.



\### MatSort



MatSort enables sorting of student records.



```typescript

@ViewChild(MatSort)

set sort(value: MatSort) {



&#x20;   this.dataSource.sort = value;



}

```



Sortable column headers are defined using mat-sort-header.



```html

<th mat-header-cell

&#x20;   \*matHeaderCellDef

&#x20;   mat-sort-header>



&#x20;   Student Name



</th>

```



The application supports sorting by student ID, student name, department and marks.



\### MatFormField and MatInput



Material form fields are used for student registration, editing and searching.



```html

<mat-form-field appearance="outline">



&#x20;   <mat-label>Student Name</mat-label>



&#x20;   <input matInput

&#x20;       formControlName="studentName">



&#x20;   <mat-error>



&#x20;       Enter a valid student name.



&#x20;   </mat-error>



</mat-form-field>

```



Material form fields support labels, hints, validation messages and consistent input styling.



\### MatButton



Material buttons are used for application navigation and CRUD operations.



```html

<button mat-flat-button type="submit">



&#x20;   Register Student



</button>

```



```html

<button mat-stroked-button

&#x20;   (click)="loadStudents()">



&#x20;   Refresh Records



</button>

```



The application uses standard, flat and outlined Material buttons.



\### MatDialog



MatDialog provides a confirmation interface before deleting student records.



The selected student information is passed to the dialog.



```typescript

const dialogRef = this.dialog.open(



&#x20;   DeleteDialog,



&#x20;   {

&#x20;       width: '420px',

&#x20;       data: student

&#x20;   }



);

```



The dialog receives student information through MAT\_DIALOG\_DATA.



```typescript

student = inject<StudentInfo>(MAT\_DIALOG\_DATA);

```



The confirmation result is returned using mat-dialog-close.



```html

<button mat-button

&#x20;   \[mat-dialog-close]="false">



&#x20;   Cancel



</button>



<button mat-flat-button

&#x20;   \[mat-dialog-close]="true">



&#x20;   Delete Student



</button>

```



The delete operation is performed only when the user confirms the action.



```typescript

dialogRef.afterClosed().subscribe(result => {



&#x20;   if (result !== true) {

&#x20;       return;

&#x20;   }



&#x20;   this.studentApi

&#x20;       .deleteStudent(student.studentId)

&#x20;       .subscribe();



});

```



\## Exercise 3 - Student Management Dashboard



The dashboard displays student information and academic performance statistics retrieved from the backend.



\### Dashboard Features



\- Total student count.

\- Passed student count.

\- Failed student count.

\- Average marks.

\- Student records table.

\- Search and filtering.

\- Column sorting.

\- Pagination.

\- Student registration.

\- Individual student details.

\- Student editing.

\- Student deletion.

\- Delete confirmation.

\- Loading indicators.

\- Error messages.

\- Refresh functionality.



\### Dynamic Statistics



Dashboard statistics are calculated from the complete student dataset.



```typescript

students = signal<StudentInfo\[]>(\[]);

```



Total students:



```typescript

get totalStudents(): number {



&#x20;   return this.students().length;



}

```



Passed students:



```typescript

get passedStudents(): number {



&#x20;   return this.students().filter(

&#x20;       student => student.marks >= 40

&#x20;   ).length;



}

```



Failed students:



```typescript

get failedStudents(): number {



&#x20;   return this.students().filter(

&#x20;       student => student.marks < 40

&#x20;   ).length;



}

```



Average marks:



```typescript

get averageMarks(): number {



&#x20;   const data = this.students();



&#x20;   if (data.length === 0) {

&#x20;       return 0;

&#x20;   }



&#x20;   const total = data.reduce(

&#x20;       (sum, student) => sum + student.marks,

&#x20;       0

&#x20;   );



&#x20;   return total / data.length;



}

```



\### Academic Grading



| Marks | Grade | Result |

|---|---|---|

| 90-100 | A+ | PASS |

| 80 to below 90 | A | PASS |

| 70 to below 80 | B | PASS |

| 60 to below 70 | C | PASS |

| 40 to below 60 | D | PASS |

| Below 40 | F | FAIL |



\### Search and Filtering



MatTableDataSource provides client-side filtering.



```typescript

applyFilter(event: Event): void {



&#x20;   const value =

&#x20;       (event.target as HTMLInputElement).value;



&#x20;   this.dataSource.filter =

&#x20;       value.trim().toLowerCase();



&#x20;   this.dataSource.paginator?.firstPage();



}

```



Students can be searched using their ID, name, department, email or other values present in the table data source.



\## Exercise 4 - Integrate All CRUD REST APIs



The existing StudentApiService is reused for backend communication.



\### REST API Endpoints



| Operation | HTTP Method | Backend Endpoint |

|---|---|---|

| Create Student | POST | /students |

| Read All Students | GET | /students |

| Read Student by ID | GET | /students/{id} |

| Update Student | PUT | /students/{id} |

| Delete Student | DELETE | /students/{id} |



\### Retrieve Student Records



```typescript

this.studentApi.getStudents().subscribe({



&#x20;   next: data => {



&#x20;       this.students.set(data);



&#x20;       this.dataSource.data = data;



&#x20;       this.loading.set(false);



&#x20;   },



&#x20;   error: error => {



&#x20;       this.error.set(error.message);



&#x20;       this.loading.set(false);



&#x20;   }



});

```



\### Student Registration



Student registration is implemented using Material form fields and Reactive Forms.



```typescript

this.studentApi.addStudent(student)

```



After successful registration, the application navigates to the dashboard.



\### Retrieve Individual Student



```typescript

this.studentApi.getStudentById(id)

```



The existing StudentDetails component displays individual student information using dynamic routing.



\### Update Student



The existing student information is retrieved and populated into the Material Reactive Form.



```typescript

this.studentForm.reset(student);

```



The student ID remains read-only during editing.



The update operation is performed using:



```typescript

this.studentApi.updateStudent(

&#x20;   this.editId,

&#x20;   student

)

```



\### Delete Student



Student deletion is performed after receiving confirmation from the Material dialog.



```typescript

this.studentApi.deleteStudent(

&#x20;   student.studentId

)

```



After successful deletion, the dashboard retrieves the latest records and recalculates the statistics.



\## Student Data Model



```typescript

export interface StudentInfo {



&#x20;   studentId: number;



&#x20;   studentName: string;



&#x20;   department: string;



&#x20;   email: string;



&#x20;   marks: number;



}

```



\## Material Reactive Forms



The MaterialStudentForm component supports both registration and editing.



```typescript

studentForm = this.fb.nonNullable.group({



&#x20;   studentId: \[

&#x20;       0,

&#x20;       \[

&#x20;           Validators.required,

&#x20;           Validators.min(1),

&#x20;           Validators.max(2147483647),

&#x20;           Validators.pattern(/^\[1-9]\[0-9]\*$/)

&#x20;       ]

&#x20;   ],



&#x20;   studentName: \[

&#x20;       '',

&#x20;       \[

&#x20;           Validators.required,

&#x20;           Validators.minLength(3),

&#x20;           Validators.pattern(/^\[A-Za-z]+( \[A-Za-z]+)\*$/)

&#x20;       ]

&#x20;   ],



&#x20;   department: \[

&#x20;       '',

&#x20;       \[

&#x20;           Validators.required,

&#x20;           Validators.pattern(/^(CSE|ECE|IT|EEE|MECH|CIVIL)$/)

&#x20;       ]

&#x20;   ],



&#x20;   email: \[

&#x20;       '',

&#x20;       \[

&#x20;           Validators.required,

&#x20;           Validators.email

&#x20;       ]

&#x20;   ],



&#x20;   marks: \[

&#x20;       0,

&#x20;       \[

&#x20;           Validators.required,

&#x20;           Validators.min(0),

&#x20;           Validators.max(100)

&#x20;       ]

&#x20;   ]



});

```



\### Form Validation Rules



| Field | Validation |

|---|---|

| Student ID | Required, positive integer |

| Student Name | Required, minimum 3 characters, letters and single spaces |

| Department | Required, valid department |

| Email | Required, valid email format |

| Marks | Required, minimum 0 and maximum 100 |



The student name pattern is used to demonstrate Angular pattern validation.



Invalid form controls display individual validation messages using mat-error.



\## Registration and Editing Flow



```mermaid

sequenceDiagram

&#x20;   participant U as User

&#x20;   participant F as Material Form

&#x20;   participant V as Angular Validators

&#x20;   participant S as StudentApiService

&#x20;   participant B as Spring Boot

&#x20;   participant D as MySQL



&#x20;   U->>F: Enter or modify student details

&#x20;   F->>V: Validate form



&#x20;   alt Invalid form

&#x20;       V-->>F: Validation errors

&#x20;       F-->>U: Display mat-error messages

&#x20;   else Valid form

&#x20;       V-->>F: Validation successful

&#x20;       F->>S: Create or update student

&#x20;       S->>B: POST or PUT request

&#x20;       B->>D: Persist student information

&#x20;       D-->>B: Saved record

&#x20;       B-->>S: JSON response

&#x20;       S-->>F: Successful response

&#x20;       F-->>U: Navigate to dashboard

&#x20;   end

```



\## Student Deletion Flow



```mermaid

sequenceDiagram

&#x20;   participant U as User

&#x20;   participant A as Dashboard

&#x20;   participant M as Material Dialog

&#x20;   participant S as StudentApiService

&#x20;   participant B as Spring Boot

&#x20;   participant D as MySQL



&#x20;   U->>A: Click Delete

&#x20;   A->>M: Open confirmation dialog

&#x20;   M-->>U: Display student information



&#x20;   alt Cancel

&#x20;       U->>M: Cancel

&#x20;       M-->>A: False

&#x20;       A-->>U: Preserve student record

&#x20;   else Confirm

&#x20;       U->>M: Confirm deletion

&#x20;       M-->>A: True

&#x20;       A->>S: deleteStudent

&#x20;       S->>B: DELETE /students/id

&#x20;       B->>D: Delete student record

&#x20;       D-->>B: Deletion completed

&#x20;       B-->>S: Successful response

&#x20;       S-->>A: Refresh records

&#x20;       A-->>U: Updated dashboard

&#x20;   end

```



\## Application Routes



| Route | Component | Purpose |

|---|---|---|

| / | Redirect | Redirect to dashboard |

| /dashboard | Dashboard | Student Management Dashboard |

| /students | Dashboard | Material student records |

| /students/:id | StudentDetails | Individual student details |

| /material-student | MaterialStudentForm | Student registration |

| /material-edit/:id | MaterialStudentForm | Student editing |

| /add-student | AddStudent | Template-Driven Form |

| /reactive-student | ReactiveStudent | Reactive Form |

| /edit-student/:id | ReactiveStudent | Previous student editing form |

| /home | HomePage | Previous Angular exercises |

| \*\* | NotFound | Invalid route handling |



\## Backend Configuration



The existing Spring Boot Student Service developed during the backend hands-on sessions is reused.



| Configuration | Value |

|---|---|

| Backend Application | student-service |

| Backend Port | 8081 |

| Angular Port | 4200 |

| Database | studentdb\_ms |

| Database Port | 3306 |

| Database Engine | MySQL |



The application uses a lightweight standalone backend configuration for local execution.



\### Program Arguments



```text

\--eureka.client.enabled=false --spring.kafka.producer.properties.max.block.ms=2000

```



\### JVM Arguments



```text

\-Xms64m -Xmx256m

```



The database password is supplied through the DB\_PASSWORD environment variable.



Kafka event publishing may be temporarily disabled when running the Student Service independently without Kafka. It should be restored when executing the complete microservices architecture.



\## Angular Proxy Configuration



```json

{

&#x20;   "/api/\*\*": {

&#x20;       "target": "http://localhost:8081",

&#x20;       "secure": false,

&#x20;       "changeOrigin": true,

&#x20;       "pathRewrite": {

&#x20;           "^/api": ""

&#x20;       }

&#x20;   }

}

```



The development proxy forwards Angular API requests to the Spring Boot backend.



| Angular Request | Backend Request |

|---|---|

| GET /api/students | GET /students |

| POST /api/students | POST /students |

| GET /api/students/3201 | GET /students/3201 |

| PUT /api/students/3201 | PUT /students/3201 |

| DELETE /api/students/3201 | DELETE /students/3201 |



\## Project Structure



```text

Day-32-Angular-Material-and-Final-Evaluation/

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

│   │   │   ├── child/

│   │   │   ├── student-card/

│   │   │   ├── lifecycle-demo/

│   │   │   ├── lifecycle-child/

│   │   │   ├── student-management/

│   │   │   └── delete-dialog/

│   │   │       ├── delete-dialog.ts

│   │   │       ├── delete-dialog.html

│   │   │       └── delete-dialog.css

│   │   ├── pages/

│   │   │   ├── dashboard/

│   │   │   │   ├── dashboard.ts

│   │   │   │   ├── dashboard.html

│   │   │   │   └── dashboard.css

│   │   │   ├── material-student-form/

│   │   │   │   ├── material-student-form.ts

│   │   │   │   ├── material-student-form.html

│   │   │   │   └── material-student-form.css

│   │   │   ├── home-page/

│   │   │   ├── students-page/

│   │   │   ├── student-details/

│   │   │   ├── add-student/

│   │   │   ├── reactive-student/

│   │   │   └── not-found/

│   │   ├── models/

│   │   │   └── student.model.ts

│   │   ├── services/

│   │   │   ├── student.ts

│   │   │   └── student-api.ts

│   │   ├── app.ts

│   │   ├── app.html

│   │   ├── app.css

│   │   ├── app.routes.ts

│   │   └── app.config.ts

│   ├── main.ts

│   ├── index.html

│   └── styles.css

├── public/

├── screenshots/

├── angular.json

├── package.json

├── package-lock.json

├── proxy.conf.json

├── tsconfig.json

├── tsconfig.app.json

├── tsconfig.spec.json

├── .gitignore

└── README.md

```



\## Files Created and Modified



| File | Description |

|---|---|

| dashboard.ts | Dashboard logic and API integration |

| dashboard.html | Material table and statistics |

| dashboard.css | Dashboard styling |

| delete-dialog.ts | Dialog data injection |

| delete-dialog.html | Delete confirmation interface |

| delete-dialog.css | Dialog styling |

| material-student-form.ts | Reactive registration and editing logic |

| material-student-form.html | Material form controls |

| material-student-form.css | Form styling |

| app.ts | Material application layout imports |

| app.html | Toolbar and sidebar navigation |

| app.css | Application layout styling |

| app.routes.ts | Final application routes |

| styles.css | Global application styling |

| package.json | Angular Material dependencies |

| angular.json | Application configuration |



\## Execution Procedure



\### Step 1 - Start MySQL



```sql

USE studentdb\_ms;



SELECT \* FROM student;

```



\### Step 2 - Start Spring Boot Student Service



Run the existing Student Service using Spring Tool Suite with the required environment variable and standalone configuration.



Verify the backend:



```text

http://localhost:8081/students

```



\### Step 3 - Install Dependencies



```bash

npm ci

```



\### Step 4 - Start Angular Application



```bash

npx ng serve -o

```



Alternatively:



```bash

npx ng serve --proxy-config proxy.conf.json -o

```



\### Step 5 - Access Dashboard



```text

http://localhost:4200/dashboard

```



\### Step 6 - Register Student



```text

http://localhost:4200/material-student

```



\### Step 7 - Edit Student



```text

http://localhost:4200/material-edit/3201

```



Use an existing student ID.



\## Sample Test Data



\### Student Registration



```json

{

&#x20;   "studentId": 3201,

&#x20;   "studentName": "Kiran",

&#x20;   "department": "CSE",

&#x20;   "email": "kiran@example.com",

&#x20;   "marks": 92

}

```



\### Student Update



```json

{

&#x20;   "studentId": 3201,

&#x20;   "studentName": "Kiran",

&#x20;   "department": "IT",

&#x20;   "email": "kiran@example.com",

&#x20;   "marks": 98

}

```



Use unused IDs and emails for registration testing.



\## MySQL Database Verification



Retrieve all student records:



```sql

USE studentdb\_ms;



SELECT \* FROM student;

```



Verify registration and updating:



```sql

SELECT \*

FROM student

WHERE student\_id = 3201;

```



Verify dashboard statistics:



```sql

SELECT

&#x20;   COUNT(\*) AS total\_students,



&#x20;   COUNT(

&#x20;       CASE WHEN marks >= 40 THEN 1 END

&#x20;   ) AS passed\_students,



&#x20;   COUNT(

&#x20;       CASE WHEN marks < 40 THEN 1 END

&#x20;   ) AS failed\_students,



&#x20;   ROUND(

&#x20;       COALESCE(AVG(marks), 0), 2

&#x20;   ) AS average\_marks



FROM student;

```



Verify deletion:



```sql

SELECT \*

FROM student

WHERE student\_id = 3201;

```



After successful deletion, the query should return zero rows.



\## Testing Scenarios



| Test Case | Expected Result |

|---|---|

| Open application | Dashboard displayed |

| Toggle sidebar | Navigation opens or closes |

| Retrieve student records | MySQL records displayed |

| Search department | Matching records displayed |

| Search invalid name | No matching records |

| Sort student ID | Numeric sorting |

| Sort student name | Alphabetical sorting |

| Sort marks | Marks-based sorting |

| Change page size | Table pagination updated |

| Navigate to next page | Next records displayed |

| Register valid student | Student saved in MySQL |

| Submit invalid form | Validation errors displayed |

| Enter duplicate ID | Backend error displayed |

| View student | Individual student details displayed |

| Edit student | Existing values populated |

| Update student | MySQL record updated |

| Cancel deletion | Student record preserved |

| Confirm deletion | Student record deleted |

| Refresh dashboard | Latest records displayed |

| Stop backend | Connection error displayed |

| Restart backend and retry | Records retrieved |

| Verify statistics using SQL | Dashboard and database values match |

| Access previous exercises | Existing demonstrations accessible |

| Production build | Application bundle generated |



\## Loading and Error Handling



Angular signals are used to manage asynchronous application states.



```typescript

loading = signal(false);



deleting = signal(false);



error = signal('');



message = signal('');

```



The application displays loading messages during backend communication.



Backend errors are handled using the centralized StudentApiService.



Users can retry failed student retrieval requests.



\## Production Build



```bash

npx ng build

```



The generated application bundle is available inside the dist directory.



The development proxy is used for local execution. Production deployment requires an appropriate backend URL or reverse proxy configuration.



\## Exercise 5 - Angular Mini-Project Evaluation



The final Angular mini-project combines the concepts developed throughout the Angular hands-on sessions.



| Day | Topic | Implementation |

|---|---|---|

| 23 | TypeScript Fundamentals | Types, classes, interfaces and CRUD |

| 24 | Angular Overview and CLI | Angular application setup |

| 25 | Components and Data Binding | Student profile |

| 26 | Directives and Pipes | Dynamic student records |

| 27 | Nested Components | Parent-child communication |

| 28 | Lifecycle Methods | Angular lifecycle demonstrations |

| 29 | Services and Dependency Injection | Shared student service |

| 30 | Routing and REST API Integration | Backend connectivity |

| 31 | Angular Forms | Template-Driven and Reactive Forms |

| 32 | Angular Material | Final Student Management Dashboard |



\## Day 31 vs Day 32



| Day 31 | Day 32 |

|---|---|

| Standard HTML forms | Angular Material forms |

| Standard navigation | Material toolbar and sidebar |

| Standard HTML table | MatTable |

| Basic search | Material table filtering |

| No Material pagination | MatPaginator |

| No Material sorting | MatSort |

| Browser confirmation | MatDialog |

| Student records page | Complete Material dashboard |

| CRUD integration | Material-based CRUD interface |



\## Concepts Covered



\- Angular Material

\- Angular CDK

\- Material Design

\- MatToolbar

\- MatSidenav

\- MatTable

\- MatTableDataSource

\- MatPaginator

\- MatSort

\- MatFormField

\- MatInput

\- MatButton

\- MatDialog

\- MAT\_DIALOG\_DATA

\- MatSelect

\- ViewChild

\- Reactive Forms

\- Angular Validators

\- Angular Router

\- Dynamic Routing

\- Dependency Injection

\- Angular Signals

\- HttpClient

\- RxJS Observables

\- REST API Integration

\- CRUD Operations

\- Database Persistence

\- Client-Side Filtering

\- Sorting and Pagination

\- Error Handling



\## Development Practices



\- Reused the existing Angular application.

\- Reused the existing Spring Boot backend.

\- Maintained separate TypeScript, HTML and CSS files.

\- Used standalone Angular components.

\- Used a centralized API service.

\- Implemented client-side and backend validation.

\- Implemented confirmation before deletion.

\- Calculated statistics dynamically.

\- Preserved previous Angular exercises.

\- Avoided storing database credentials in frontend code.

\- Maintained independent daily GitHub submissions.



\## Limitations



\- Sorting, filtering and pagination are performed on the client side.

\- The development proxy is intended for local execution.

\- Authentication and authorization are not implemented.

\- The Admin Portal label represents the interface, not an authenticated administrator role.

\- The student name validation pattern accepts only English letters and single spaces.

\- The sidebar uses manual toggling on smaller screens.

\- Eureka, API Gateway and Kafka are not required for standalone frontend execution.

\- Production deployment requires additional configuration.



\## Screenshots



The screenshots directory is intended to contain execution evidence covering Angular Material installation, dashboard statistics, student records, search, sorting, pagination, Material forms, validation, CRUD operations, confirmation dialogs, MySQL persistence, error handling and production build.



\## Evaluation Criteria



| Criterion | Marks |

|---|---:|

| Implementation | 4 |

| Execution | 2 |

| Screenshots | 1 |

| Understanding | 2 |

| GitHub Submission | 1 |

| Total | 10 |



\## Result



Angular Material components were integrated into the existing Student Management System.



The final mini-project provides a Material-based dashboard, dynamic statistics, searchable and sortable student records, pagination, registration and editing forms, and confirmation-based student deletion.



The application integrates Spring Boot REST APIs with MySQL database persistence.



This concludes the Angular hands-on practice and the implementation phase of the 32 Wipro TalentNext Full Stack Development hands-on sessions, excluding the separate capstone project.



\## Author



Shaik Abdul Kalam Azaad



Wipro TalentNext - Full Stack Development



\## Repository



https://github.com/klu2300031662/WTN-FullStack-Practice

