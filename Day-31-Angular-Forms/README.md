\# Day 31 - Angular Forms



\## Overview



This hands-on exercise demonstrates Template-Driven Forms and Reactive Forms using Angular through a full-stack Student Management System.



The existing Angular application was enhanced with student registration forms, form validation, individual validation messages, form state management and student editing functionality.



Both forms communicate with the existing Spring Boot Student Service using REST APIs, allowing student information to be stored and updated in the MySQL database.



\## Objectives



\- Understand Angular Forms.

\- Implement Template-Driven Forms.

\- Implement Reactive Forms.

\- Understand FormsModule and ReactiveFormsModule.

\- Implement FormGroup, FormControl and FormBuilder.

\- Implement built-in Angular validators.

\- Display individual validation messages.

\- Understand Angular form states.

\- Submit form data using HTTP POST requests.

\- Update existing student records using HTTP PUT requests.

\- Implement form reset functionality.

\- Handle backend errors.

\- Complete frontend CRUD integration.



\## Technologies Used



\### Frontend



\- Angular

\- Angular CLI

\- TypeScript

\- FormsModule

\- ReactiveFormsModule

\- Angular Router

\- Angular HttpClient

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

\- Browser Developer Tools

\- Git and GitHub



\## Application Architecture



```mermaid

flowchart TD

&#x20;   A\[Angular Student Management System]

&#x20;   B\[Template-Driven Form]

&#x20;   C\[Reactive Form]

&#x20;   D\[Form Validation]

&#x20;   E\[StudentApiService]

&#x20;   F\[Angular HttpClient]

&#x20;   G\[Angular Development Proxy]

&#x20;   H\[Spring Boot Student Service]

&#x20;   I\[Student Controller]

&#x20;   J\[Student Service]

&#x20;   K\[Student Repository]

&#x20;   L\[(MySQL Database)]



&#x20;   A --> B

&#x20;   A --> C

&#x20;   B --> D

&#x20;   C --> D

&#x20;   D --> E

&#x20;   E --> F

&#x20;   F --> G

&#x20;   G --> H

&#x20;   H --> I

&#x20;   I --> J

&#x20;   J --> K

&#x20;   K --> L

```



\## Exercises Implemented



\### Exercise 1 - Template-Driven Student Registration Form



Implemented a student registration form using FormsModule.



Template-Driven Forms define form controls and validation rules primarily inside the HTML template.



The FormsModule is imported into the standalone Angular component.



```typescript

import { FormsModule, NgForm } from '@angular/forms';

```



```typescript

imports: \[FormsModule, RouterLink]

```



The form is accessed using an ngForm template reference.



```html

<form

&#x20;   #studentForm="ngForm"

&#x20;   (ngSubmit)="saveStudent(studentForm)"

&#x20;   novalidate>

</form>

```



Two-way data binding is implemented using ngModel.



```html

<input

&#x20;   type="text"

&#x20;   name="studentName"

&#x20;   \[(ngModel)]="student.studentName"

&#x20;   required

&#x20;   minlength="3">

```



The student object maintains the form data.



```typescript

student: StudentInfo = {

&#x20;   studentId: 0,

&#x20;   studentName: '',

&#x20;   department: '',

&#x20;   email: '',

&#x20;   marks: 0

};

```



The form is validated before sending the student information to the backend.



\### Exercise 2 - Reactive Forms



Created a separate ReactiveStudent component.



Reactive Forms define the form model and validation rules explicitly inside the TypeScript class.



```typescript

import {

&#x20;   FormBuilder,

&#x20;   ReactiveFormsModule,

&#x20;   Validators

} from '@angular/forms';

```



```typescript

imports: \[ReactiveFormsModule, RouterLink]

```



FormBuilder is injected into the component.



```typescript

private fb = inject(FormBuilder);

```



A strongly typed form group is created using FormBuilder.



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



The form group is connected to the HTML template using formGroup.



```html

<form

&#x20;   \[formGroup]="studentForm"

&#x20;   (ngSubmit)="saveStudent()"

&#x20;   novalidate>

</form>

```



Individual form controls are connected using formControlName.



```html

<input

&#x20;   type="text"

&#x20;   formControlName="studentName">

```



\### Exercise 3 - Angular Form Validation



Implemented the following built-in validators in both forms.



| Validator | Template-Driven Forms | Reactive Forms |

|---|---|---|

| Required | required | Validators.required |

| Minimum Length | minlength | Validators.minLength() |

| Email | email | Validators.email |

| Pattern | pattern | Validators.pattern() |

| Minimum | min | Validators.min() |

| Maximum | max | Validators.max() |



\### Validation Rules



| Field | Validation |

|---|---|

| Student ID | Required, positive integer, maximum 2147483647 |

| Student Name | Required, minimum 3 characters, letters and single spaces |

| Department | Required, selection from available departments |

| Email | Required, valid email format |

| Marks | Required, minimum 0, maximum 100 |



Available departments:



\- CSE

\- ECE

\- IT

\- EEE

\- MECH

\- CIVIL



The student name pattern is used for demonstrating Angular pattern validation.



\### Exercise 4 - Display Validation Messages



Individual validation messages are displayed when a form control is invalid and has been touched or the form has been submitted.



Template-Driven Form validation example:



```html

@if (studentName.invalid \&\&

&#x20;    (studentName.touched || studentForm.submitted)) {



&#x20;   <div class="validation-error">



&#x20;       @if (studentName.errors?.\['required']) {



&#x20;           Student name is required.



&#x20;       } @else if (studentName.errors?.\['minlength']) {



&#x20;           Name must contain at least 3 characters.



&#x20;       } @else if (studentName.errors?.\['pattern']) {



&#x20;           Use letters and single spaces only.



&#x20;       }



&#x20;   </div>



}

```



Reactive Form validation helper:



```typescript

showError(

&#x20;   field: keyof typeof this.studentForm.controls

): boolean {



&#x20;   const control = this.studentForm.controls\[field];



&#x20;   return control.invalid \&\&

&#x20;       (control.touched || this.submitted);



}

```



Reactive Form validation example:



```html

@if (showError('email')) {



&#x20;   <div class="validation-error">



&#x20;       @if (f.email.errors?.\['required']) {



&#x20;           Email is required.



&#x20;       } @else {



&#x20;           Enter a valid email address.



&#x20;       }



&#x20;   </div>



}

```



Invalid forms are prevented from being submitted to the backend.



```typescript

if (this.studentForm.invalid) {



&#x20;   this.studentForm.markAllAsTouched();



&#x20;   this.error.set(

&#x20;       'Please correct the validation errors.'

&#x20;   );



&#x20;   return;



}

```



\### Exercise 5 - Submit Form Data to Spring Boot REST API



The existing StudentApiService developed during Day 30 is reused.



```typescript

addStudent(student: StudentInfo): Observable<StudentInfo> {



&#x20;   return this.http

&#x20;       .post<StudentInfo>(this.apiUrl, student)

&#x20;       .pipe(catchError(this.handleError));



}

```



After successful validation, the student information is submitted to the Spring Boot backend.



```typescript

this.studentApi.addStudent(payload).subscribe({



&#x20;   next: data => {



&#x20;       console.log(

&#x20;           'Template-driven form submitted:',

&#x20;           data

&#x20;       );



&#x20;       this.saving.set(false);



&#x20;       this.success.set(

&#x20;           'Student registered successfully.'

&#x20;       );



&#x20;       this.router.navigate(\['/students']);



&#x20;   },



&#x20;   error: error => {



&#x20;       this.error.set(error.message);



&#x20;       this.saving.set(false);



&#x20;   }



});

```



The Spring Boot backend stores the student information in MySQL using Spring Data JPA.



\## Additional Implementation - Student Editing



Student editing functionality is implemented using the Reactive Form.



A dynamic route is created for editing student records.



```typescript

{

&#x20;   path: 'edit-student/:id',

&#x20;   component: ReactiveStudent

}

```



The student ID is retrieved from the route parameter.



```typescript

const id = this.route.snapshot.paramMap.get('id');

```



The existing student information is retrieved using the GET API.



```typescript

this.studentApi.getStudentById(this.editId)

```



The Reactive Form is populated using patchValue().



```typescript

this.studentForm.patchValue(student);



this.studentForm.markAsPristine();



this.studentForm.markAsUntouched();

```



The student ID is read-only during editing.



```html

<input

&#x20;   type="number"

&#x20;   formControlName="studentId"

&#x20;   \[readOnly]="isEditing()">

```



The appropriate REST API method is selected depending on the form mode.



```typescript

const request = this.isEditing()



&#x20;   ? this.studentApi.updateStudent(

&#x20;       this.editId,

&#x20;       student

&#x20;     )



&#x20;   : this.studentApi.addStudent(student);

```



The update method communicates with the Spring Boot PUT API.



```typescript

updateStudent(

&#x20;   id: number,

&#x20;   student: StudentInfo

): Observable<StudentInfo> {



&#x20;   return this.http

&#x20;       .put<StudentInfo>(

&#x20;           `${this.apiUrl}/${id}`,

&#x20;           student

&#x20;       )

&#x20;       .pipe(catchError(this.handleError));



}

```



After successful submission, the application navigates back to the Student Records page.



\## Student Data Model



The existing StudentInfo interface is reused.



```typescript

export interface StudentInfo {



&#x20;   studentId: number;



&#x20;   studentName: string;



&#x20;   department: string;



&#x20;   email: string;



&#x20;   marks: number;



}

```



\## Angular Form States



| State | Description |

|---|---|

| Valid | All validation rules are satisfied |

| Invalid | One or more validation rules have failed |

| Pristine | Form value has not been modified by the user |

| Dirty | Form value has been modified by the user |

| Touched | User has interacted with and left the form control |

| Untouched | Form control has not been marked as touched |

| Pending | Asynchronous validation is in progress |



Form validity and modification status are displayed dynamically in the application.



\## Form Reset Functionality



\### Template-Driven Form



```typescript

form.resetForm(this.student);

```



The form values and interaction states are reset.



\### Reactive Form



```typescript

this.studentForm.reset({



&#x20;   studentId: 0,

&#x20;   studentName: '',

&#x20;   department: '',

&#x20;   email: '',

&#x20;   marks: 0



});

```



In edit mode, resetting the form retrieves the latest saved student information from the backend.



\## Template-Driven Forms vs Reactive Forms



| Feature | Template-Driven Forms | Reactive Forms |

|---|---|---|

| Module | FormsModule | ReactiveFormsModule |

| Form Definition | HTML Template | TypeScript |

| Data Binding | ngModel | formControlName |

| Form Reference | NgForm | FormGroup |

| Validation | HTML Attributes | Validators Class |

| Form Model | Implicit | Explicit |

| Form Control | Managed by directives | Explicitly defined |

| Unit Testing | Less straightforward | Easier |

| Dynamic Forms | Less flexible | More flexible |

| Suitable For | Simple forms | Complex forms |



\## Application Routes



| Route | Component | Purpose |

|---|---|---|

| / | Redirect | Redirect to Home |

| /home | HomePage | Application Home |

| /students | StudentsPage | Student Records |

| /students/:id | StudentDetails | Individual Student Details |

| /add-student | AddStudent | Template-Driven Form |

| /reactive-student | ReactiveStudent | Reactive Registration Form |

| /edit-student/:id | ReactiveStudent | Edit Student |

| \*\* | NotFound | Invalid Route Handling |



\## REST API Integration



| Operation | HTTP Method | Backend Endpoint |

|---|---|---|

| Retrieve All Students | GET | /students |

| Retrieve Student by ID | GET | /students/{id} |

| Register Student | POST | /students |

| Update Student | PUT | /students/{id} |

| Delete Student | DELETE | /students/{id} |



All five REST API operations have corresponding Angular frontend functionality.



\## Student Registration Flow



```mermaid

sequenceDiagram

&#x20;   participant U as User

&#x20;   participant F as Angular Form

&#x20;   participant V as Angular Validators

&#x20;   participant S as StudentApiService

&#x20;   participant B as Spring Boot

&#x20;   participant D as MySQL



&#x20;   U->>F: Enter student information

&#x20;   F->>V: Validate form controls



&#x20;   alt Invalid Form

&#x20;       V-->>F: Validation errors

&#x20;       F-->>U: Display individual error messages

&#x20;   else Valid Form

&#x20;       V-->>F: Validation successful

&#x20;       F->>S: addStudent

&#x20;       S->>B: POST /students

&#x20;       B->>D: Save student

&#x20;       D-->>B: Saved record

&#x20;       B-->>S: JSON response

&#x20;       S-->>F: Successful response

&#x20;       F-->>U: Navigate to Student Records

&#x20;   end

```



\## Student Editing Flow



```mermaid

sequenceDiagram

&#x20;   participant U as User

&#x20;   participant R as Angular Router

&#x20;   participant F as Reactive Form

&#x20;   participant S as StudentApiService

&#x20;   participant B as Spring Boot

&#x20;   participant D as MySQL



&#x20;   U->>R: Click Edit Student

&#x20;   R->>F: Load edit route

&#x20;   F->>S: getStudentById

&#x20;   S->>B: GET /students/id

&#x20;   B->>D: Retrieve student

&#x20;   D-->>B: Student record

&#x20;   B-->>S: JSON response

&#x20;   S-->>F: Student information

&#x20;   F->>F: Populate form using patchValue

&#x20;   U->>F: Modify student information

&#x20;   F->>F: Validate form

&#x20;   F->>S: updateStudent

&#x20;   S->>B: PUT /students/id

&#x20;   B->>D: Update student

&#x20;   D-->>B: Updated record

&#x20;   B-->>S: Successful response

&#x20;   S-->>F: Updated student

&#x20;   F-->>U: Navigate to Student Records

```



\## Backend Configuration



The existing Spring Boot Student Service is reused without creating an additional backend project.



| Configuration | Value |

|---|---|

| Application | student-service |

| Backend Port | 8081 |

| Angular Port | 4200 |

| Database | studentdb\_ms |

| Database Port | 3306 |

| Database Engine | MySQL |



The application uses a lightweight standalone backend configuration.



Eureka Server, API Gateway, Course Service, Marks Service and Kafka are not required for this standalone exercise.



\### Program Arguments



```text

\--eureka.client.enabled=false --spring.kafka.producer.properties.max.block.ms=2000

```



\### JVM Arguments



```text

\-Xms64m -Xmx256m

```



The database password is supplied through the DB\_PASSWORD environment variable.



Kafka event publishing may be temporarily disabled when executing the Student Service without a Kafka broker. It should be restored when running the complete microservices architecture.



\## Angular Proxy Configuration



The existing proxy configuration is reused.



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



The Angular development proxy forwards API requests to the Spring Boot backend.



| Angular Request | Backend Request |

|---|---|

| GET /api/students | GET /students |

| POST /api/students | POST /students |

| GET /api/students/3101 | GET /students/3101 |

| PUT /api/students/3101 | PUT /students/3101 |

| DELETE /api/students/3101 | DELETE /students/3101 |



\## Project Structure



```text

Day-31-Angular-Forms/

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

│   │   │   └── student-management/

│   │   ├── pages/

│   │   │   ├── home-page/

│   │   │   ├── students-page/

│   │   │   ├── student-details/

│   │   │   ├── add-student/

│   │   │   │   ├── add-student.ts

│   │   │   │   ├── add-student.html

│   │   │   │   └── add-student.css

│   │   │   ├── reactive-student/

│   │   │   │   ├── reactive-student.ts

│   │   │   │   ├── reactive-student.html

│   │   │   │   └── reactive-student.css

│   │   │   └── not-found/

│   │   ├── services/

│   │   │   ├── student.ts

│   │   │   └── student-api.ts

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

├── proxy.conf.json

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

| add-student.ts | Template-Driven Form logic |

| add-student.html | Template-Driven Form and validation messages |

| add-student.css | Form styling |

| reactive-student.ts | Reactive Form and student editing logic |

| reactive-student.html | Reactive Form interface |

| reactive-student.css | Reactive Form styling |

| students-page.html | Student editing navigation |

| students-page.css | Edit button styling |

| app.routes.ts | Registration and editing routes |

| app.html | Updated navigation |



\## Execution Procedure



\### Step 1 - Start MySQL



Connect to the existing MySQL database.



```sql

USE studentdb\_ms;



SELECT \* FROM student;

```



\### Step 2 - Start Spring Boot Student Service



Run the existing Student Service using Spring Tool Suite.



Configure the DB\_PASSWORD environment variable and standalone program arguments.



Verify backend connectivity:



```text

http://localhost:8081/students

```



\### Step 3 - Install Angular Dependencies



```bash

npm install

```



\### Step 4 - Start Angular Application



```bash

npx ng serve -o

```



Alternatively:



```bash

npx ng serve --proxy-config proxy.conf.json -o

```



\### Step 5 - Access Application



```text

http://localhost:4200/home

```



\### Step 6 - Access Template-Driven Form



```text

http://localhost:4200/add-student

```



\### Step 7 - Access Reactive Form



```text

http://localhost:4200/reactive-student

```



\### Step 8 - Edit Student



```text

http://localhost:4200/edit-student/3101

```



Use an existing student ID for editing.



\## Sample Test Data



\### Template-Driven Form Registration



```json

{

&#x20;   "studentId": 3101,

&#x20;   "studentName": "Naveen",

&#x20;   "department": "CSE",

&#x20;   "email": "naveen@example.com",

&#x20;   "marks": 95

}

```



\### Reactive Form Registration



```json

{

&#x20;   "studentId": 3102,

&#x20;   "studentName": "Suresh",

&#x20;   "department": "ECE",

&#x20;   "email": "suresh@example.com",

&#x20;   "marks": 88

}

```



\### Student Update



```json

{

&#x20;   "studentId": 3101,

&#x20;   "studentName": "Naveen",

&#x20;   "department": "IT",

&#x20;   "email": "naveen@example.com",

&#x20;   "marks": 98

}

```



Use unused student IDs and emails for registration testing.



\## MySQL Database Verification



```sql

USE studentdb\_ms;



SELECT \* FROM student;

```



Verify the sample student records:



```sql

SELECT \*

FROM student

WHERE student\_id IN (3101, 3102);

```



Verify the updated student:



```sql

SELECT

&#x20;   student\_id,

&#x20;   student\_name,

&#x20;   department,

&#x20;   email,

&#x20;   marks

FROM student

WHERE student\_id = 3101;

```



\## Testing Scenarios



| Test Case | Expected Result |

|---|---|

| Submit empty form | Required validation errors |

| Enter negative student ID | Invalid ID error |

| Enter decimal student ID | Pattern validation error |

| Enter student ID above integer range | Maximum validation error |

| Enter name with fewer than 3 characters | Minimum length error |

| Enter numbers in student name | Pattern validation error |

| Leave department unselected | Required validation error |

| Enter invalid email | Email validation error |

| Enter negative marks | Minimum validation error |

| Enter marks greater than 100 | Maximum validation error |

| Enter marks equal to 0 | Valid marks |

| Enter marks equal to 100 | Valid marks |

| Submit valid Template-Driven Form | Student registered |

| Submit valid Reactive Form | Student registered |

| Submit duplicate student ID | Backend error displayed |

| Open edit route | Existing student information loaded |

| Modify student information | Form becomes dirty |

| Update student | Student record updated in MySQL |

| Reset registration form | Initial values restored |

| Reset editing form | Latest saved values retrieved |

| Open invalid edit route | Error message displayed |

| Stop backend | Connection error displayed |

| Refresh student records | Persistent database records displayed |

| Production build | Application bundle generated |



\## Error Handling



The application uses Angular signals to manage asynchronous request states.



```typescript

loading = signal(false);



saving = signal(false);



error = signal('');



success = signal('');

```



Form submission is prevented while an existing save operation is in progress.



Backend errors are handled through the existing StudentApiService.



The application displays error messages for failed registration, invalid student IDs, failed updates and backend connectivity problems.



\## Day 30 vs Day 31



| Day 30 | Day 31 |

|---|---|

| Angular Routing | Advanced Angular Forms |

| Basic registration form | Template-Driven and Reactive Forms |

| Basic input validation | Built-in Angular validators |

| General validation messages | Individual field validation messages |

| GET, POST and DELETE interface | Complete CRUD interface |

| Student details routing | Dynamic student editing |

| Basic form handling | FormGroup and FormBuilder |

| Local form values | Explicit form state management |



\## Complete CRUD Functionality



| Operation | Implementation |

|---|---|

| Create | Template-Driven and Reactive Forms |

| Read All | Student Records Page |

| Read One | Student Details Page |

| Update | Reactive Editing Form |

| Delete | Student Records Delete Action |



\## Production Build



```bash

npx ng build

```



The production application bundle is generated inside the dist directory.



\## Concepts Covered



\- Angular Forms

\- Template-Driven Forms

\- Reactive Forms

\- FormsModule

\- ReactiveFormsModule

\- NgForm

\- NgModel

\- FormGroup

\- FormControl

\- FormBuilder

\- Validators

\- Required Validation

\- Minimum Length Validation

\- Email Validation

\- Pattern Validation

\- Minimum and Maximum Validation

\- Form States

\- Form Submission

\- Form Reset

\- patchValue()

\- getRawValue()

\- markAllAsTouched()

\- Dependency Injection

\- Dynamic Routing

\- HTTP POST

\- HTTP PUT

\- REST API Integration

\- RxJS Observables

\- Angular Signals

\- Database Persistence

\- Complete CRUD Operations



\## Development Practices



\- Reused the existing Angular project.

\- Reused the existing Spring Boot REST APIs.

\- Maintained separate TypeScript, HTML and CSS files.

\- Used standalone Angular components.

\- Implemented client-side validation.

\- Preserved backend validation.

\- Reused a common student data model.

\- Reused a centralized REST API service.

\- Prevented duplicate form submissions while saving.

\- Preserved previous Angular exercises.

\- Avoided storing database credentials in frontend code.



\## Limitations



\- The Angular development proxy is intended for local development.

\- The student name validation pattern accepts only English letters and single spaces for demonstration purposes.

\- The form success message may not remain visible because successful submission immediately navigates to the Student Records page.

\- Authentication and authorization are not implemented.

\- Eureka Server and API Gateway are not used in standalone execution.

\- Kafka event publishing may be temporarily disabled during independent backend execution.

\- Angular Material components will be introduced in the final Angular exercise.



\## Screenshots



The screenshots directory contains application execution evidence covering Template-Driven Forms, Reactive Forms, validation messages, student registration, editing, REST API requests, MySQL database verification and production build.



\## Result



Template-Driven Forms and Reactive Forms were implemented in the Angular Student Management System.



Built-in Angular validators, individual validation messages, form state management and form reset functionality were integrated.



Student registration and editing were connected to the existing Spring Boot REST APIs, completing frontend CRUD functionality with persistent MySQL storage.



The application is prepared for Angular Material integration and final mini-project evaluation.



\## Author



Shaik Abdul Kalam Azaad



Wipro TalentNext - Full Stack Development

