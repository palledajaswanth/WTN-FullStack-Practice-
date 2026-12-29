\# Day 29 - Angular Services and Dependency Injection



\## Overview



This hands-on exercise demonstrates Angular services, dependency injection, shared application state and CRUD operations through a Student Management System.



The existing Angular application was enhanced with a centralized StudentService and a StudentManagement component. Student profile information was moved from the existing Student component into the shared service.



Angular signals and computed values were implemented to provide reactive student records and statistics.



\## Objectives



\- Understand Angular services.

\- Create a reusable StudentService.

\- Understand the Injectable decorator.

\- Implement constructor dependency injection.

\- Move student data from StudentComponent to StudentService.

\- Implement complete CRUD operations.

\- Share student information between components.

\- Implement reactive state management using Angular signals.

\- Implement input validation and duplicate ID handling.

\- Prepare the application for REST API integration.



\## Technologies Used



\- Angular

\- Angular CLI

\- TypeScript

\- Angular Signals

\- HTML5

\- CSS3

\- Angular FormsModule

\- Node.js

\- npm

\- Visual Studio Code

\- Git and GitHub



\## Exercises Implemented



\### Exercise 1 - Create StudentService



Created a reusable Angular service using Angular CLI.



```bash

ng generate service services/student --skip-tests

```



Implemented the Injectable decorator.



```typescript

@Injectable({

&#x20; providedIn: 'root'

})

export class StudentService {



}

```



The providedIn root configuration makes the service available throughout the application through the root injector.



\### Exercise 2 - Move Student Data into StudentService



Student information is maintained inside a private signal-based array in StudentService.



```typescript

private students = signal<StudentInfo\[]>(\[

&#x20;   {

&#x20;       studentId: 101,

&#x20;       studentName: 'Rahul',

&#x20;       department: 'CSE',

&#x20;       email: 'rahul@example.com',

&#x20;       marks: 95

&#x20;   }

]);

```



The above code illustrates one record. The complete implementation contains seven initial student records.



The existing Student component retrieves profile information from StudentService instead of maintaining hardcoded profile information.



```typescript

ngOnInit(): void {



&#x20;   this.loadStudent();



}

```



```typescript

loadStudent(): void {



&#x20;   const student = this.studentService.getStudentById(

&#x20;       this.studentId

&#x20;   );



&#x20;   if (student) {



&#x20;       this.studentName = student.studentName;

&#x20;       this.department = student.department;

&#x20;       this.email = student.email;

&#x20;       this.marks = student.marks;



&#x20;   } else {



&#x20;       this.message = 'Student record not found in service.';



&#x20;   }



}

```



\### Exercise 3 - Inject StudentService into StudentComponent



Implemented constructor dependency injection.



```typescript

constructor(private studentService: StudentService) {



}

```



Angular automatically provides the StudentService instance to the component.



Both Student and StudentManagement components use the same root-provided service.



\### Exercise 4 - Implement CRUD Methods



Implemented all five required service methods.



\#### Retrieve All Students



```typescript

getStudents(): StudentInfo\[] {



&#x20;   return this.students().map(

&#x20;       student => ({ ...student })

&#x20;   );



}

```



\#### Retrieve Student by ID



```typescript

getStudentById(id: number): StudentInfo | undefined {



&#x20;   const student = this.students().find(

&#x20;       student => student.studentId === id

&#x20;   );



&#x20;   return student ? { ...student } : undefined;



}

```



\#### Add Student



```typescript

addStudent(student: StudentInfo): boolean {



&#x20;   if (this.getStudentById(student.studentId)) {

&#x20;       return false;

&#x20;   }



&#x20;   this.students.update(students => \[

&#x20;       ...students,

&#x20;       { ...student }

&#x20;   ]);



&#x20;   console.log('Student added:', student);



&#x20;   return true;



}

```



\#### Update Student



```typescript

updateStudent(

&#x20;   id: number,

&#x20;   updatedStudent: StudentInfo

): boolean {



&#x20;   if (!this.getStudentById(id)) {

&#x20;       return false;

&#x20;   }



&#x20;   this.students.update(students =>

&#x20;       students.map(student =>

&#x20;           student.studentId === id

&#x20;               ? { ...updatedStudent, studentId: id }

&#x20;               : student

&#x20;       )

&#x20;   );



&#x20;   console.log('Student updated:', updatedStudent);



&#x20;   return true;



}

```



\#### Delete Student



```typescript

deleteStudent(id: number): boolean {



&#x20;   if (!this.getStudentById(id)) {

&#x20;       return false;

&#x20;   }



&#x20;   this.students.update(students =>

&#x20;       students.filter(

&#x20;           student => student.studentId !== id

&#x20;       )

&#x20;   );



&#x20;   console.log('Student deleted:', id);



&#x20;   return true;



}

```



\### Exercise 5 - Understand Dependency Injection



Dependency injection allows Angular to supply required dependencies to components without manually creating service instances.



Benefits include:



\- Loose coupling.

\- Centralized business logic.

\- Shared application state.

\- Improved component reusability.

\- Easier maintenance.

\- Improved testability.

\- Separation of presentation and data management.



\## Student Data Model



Reused the StudentInfo interface created during Day 27.



```typescript

export interface StudentInfo {

&#x20;   studentId: number;

&#x20;   studentName: string;

&#x20;   department: string;

&#x20;   email: string;

&#x20;   marks: number;

}

```



\## Initial Student Records



| Student ID | Name | Department | Marks | Result |

|---|---|---|---:|---|

| 101 | Rahul | CSE | 95 | PASS |

| 102 | Priya | ECE | 89 | PASS |

| 103 | Arjun | CSE | 92 | PASS |

| 104 | Sneha | IT | 87 | PASS |

| 105 | Karthik | CSE | 96 | PASS |

| 106 | Azaad | CSE | 98 | PASS |

| 107 | Varun | EEE | 35 | FAIL |



\## CRUD Operations



| Method | Operation | Description |

|---|---|---|

| getStudents() | READ | Retrieves all student records |

| getStudentById() | READ | Retrieves a specific student |

| addStudent() | CREATE | Registers a new student |

| updateStudent() | UPDATE | Modifies an existing student |

| deleteStudent() | DELETE | Removes a student |



\## Reactive State Management



Implemented Angular signals to maintain shared student information.



```typescript

private students = signal<StudentInfo\[]>(\[]);

```



The actual service initializes the signal with seven student records.



Computed values are used to retrieve reactive student information.



```typescript

students = computed(() =>

&#x20;   this.studentService.getStudents()

);

```



\### Total Students



```typescript

totalStudents = computed(() =>

&#x20;   this.students().length

);

```



\### Passed Students



```typescript

passedStudents = computed(() =>

&#x20;   this.students().filter(

&#x20;       student => student.marks >= 40

&#x20;   ).length

);

```



\### Failed Students



```typescript

failedStudents = computed(() =>

&#x20;   this.students().filter(

&#x20;       student => student.marks < 40

&#x20;   ).length

);

```



Student statistics automatically update when records are added, updated or deleted.



\## Student Management Dashboard



The StudentManagement component provides the following functionality:



\- Display all student records.

\- Register new students.

\- Retrieve students by ID.

\- Update existing student information.

\- Delete student records.

\- Confirm student deletion.

\- Search by name, ID, department or email.

\- Display academic grades.

\- Display pass or fail status.

\- Display reactive student statistics.

\- Validate student information.

\- Prevent duplicate student IDs.

\- Display success and error messages.



\## Input Validation



| Field | Validation |

|---|---|

| Student ID | Positive integer |

| Student Name | Required |

| Department | Must belong to the supported departments |

| Email | Valid email format |

| Marks | Numeric value between 0 and 100 |

| Duplicate ID | Existing student ID cannot be added again |



Student IDs remain read-only during editing.



\## Shared Service Communication



The existing Student Profile component and StudentManagement component use the same StudentService instance.



When the Student Profile is saved, the service updates the shared student signal. The StudentManagement table automatically reflects the updated information.



The Student Profile can reload the latest service values using its Reset Profile functionality.



```mermaid

flowchart TD

&#x20;   A\[Student Profile Component]

&#x20;   B\[Student Management Component]

&#x20;   C\[StudentService]

&#x20;   D\[Shared Student Signal]

&#x20;   E\[Reactive Student Records]

&#x20;   F\[Computed Statistics]



&#x20;   A -->|Dependency Injection| C

&#x20;   B -->|Dependency Injection| C



&#x20;   C --> D

&#x20;   D --> E

&#x20;   D --> F



&#x20;   E --> B

&#x20;   F --> B

```



\## CRUD Execution Flow



```mermaid

sequenceDiagram

&#x20;   participant U as User

&#x20;   participant C as StudentManagement

&#x20;   participant S as StudentService

&#x20;   participant D as Student Signal



&#x20;   U->>C: Enter student information

&#x20;   C->>C: Validate input

&#x20;   C->>S: addStudent

&#x20;   S->>D: Check duplicate ID

&#x20;   S->>D: Update student records

&#x20;   S-->>C: Return operation status

&#x20;   D-->>C: Reactive data update

&#x20;   C-->>U: Display updated table and message

```



\## Application Architecture



```mermaid

flowchart TD

&#x20;   A\[Root App Component]

&#x20;   A --> B\[Header]

&#x20;   A --> C\[Home]

&#x20;   A --> D\[Student Profile]

&#x20;   A --> E\[Student List]

&#x20;   A --> F\[Directives Demo]

&#x20;   A --> G\[Parent and Child Components]

&#x20;   A --> H\[Lifecycle Demo]

&#x20;   A --> I\[Student Management]

&#x20;   A --> J\[Footer]



&#x20;   D --> K\[StudentService]

&#x20;   I --> K



&#x20;   K --> L\[Student Data Signal]

&#x20;   K --> M\[CRUD Operations]

```



\## Project Structure



```text

Day-29-Angular-Services-and-Dependency-Injection/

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

│   │   │       ├── student-management.ts

│   │   │       ├── student-management.html

│   │   │       └── student-management.css

│   │   ├── services/

│   │   │   └── student.ts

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

| services/student.ts | Shared StudentService and CRUD operations |

| student-management.ts | CRUD component logic and validation |

| student-management.html | Dashboard, forms and student records |

| student-management.css | Responsive dashboard styling |

| components/student/student.ts | Service-backed student profile |

| student.model.ts | Reused shared student interface |

| app.ts | StudentManagement component integration |

| app.html | Updated root component composition |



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



Scroll down to the Student Management Service section.



\### Step 4 - Test CRUD Operations



Perform student registration, retrieval, modification and deletion using the dashboard.



\### Step 5 - Observe Console Output



Open browser developer tools using F12 and select the Console tab.



\## Sample CRUD Testing Data



```json

{

&#x20;   "studentId": 108,

&#x20;   "studentName": "Naveen",

&#x20;   "department": "CSE",

&#x20;   "email": "naveen@example.com",

&#x20;   "marks": 91

}

```



Update the department to IT and marks to 97.



Delete the student after completing the update operation.



\## Expected Console Output



```text

StudentService injected successfully



Student added:

{

&#x20;   studentId: 108,

&#x20;   studentName: "Naveen",

&#x20;   department: "CSE",

&#x20;   email: "naveen@example.com",

&#x20;   marks: 91

}



Student updated:

{

&#x20;   studentId: 108,

&#x20;   studentName: "Naveen",

&#x20;   department: "IT",

&#x20;   email: "naveen@example.com",

&#x20;   marks: 97

}



Student deleted: 108

```



\## Testing Scenarios



| Test Case | Expected Result |

|---|---|

| Open application | Seven initial student records displayed |

| Retrieve all students | Complete student list displayed |

| Find student ID 106 | Azaad information displayed |

| Find nonexistent ID | Student not found message |

| Add student ID 108 | Student added successfully |

| Add duplicate ID | Duplicate ID rejected |

| Update student | Updated details displayed |

| Delete student | Student removed after confirmation |

| Cancel deletion | Student record retained |

| Enter negative ID | Validation error |

| Enter decimal ID | Validation error |

| Enter empty name | Required name validation |

| Enter invalid email | Email validation error |

| Enter marks above 100 | Marks validation error |

| Enter negative marks | Marks validation error |

| Search student name | Matching records displayed |

| Update Student Profile | Shared service and CRUD table updated |

| Reload Student Profile | Latest service values displayed |

| Add or delete student | Statistics updated automatically |

| Production build | Application bundle generated |



\## Error Encountered and Resolution



\### TS2339 - Property pageTitle Does Not Exist on Type Student



During integration, the Angular compiler reported:



```text

TS2339: Property 'pageTitle' does not exist on type 'Student'.

```



\### Root Cause



The existing Student HTML template referenced the pageTitle property through interpolation.



```html

<h2 class="section-title">{{ pageTitle }}</h2>

```



The property was omitted while replacing the original Student component with the service-based implementation.



\### Resolution



Restored the missing property in the Student class.



```typescript

pageTitle: string = 'Student Profile';

```



The existing HTML and CSS were preserved.



\## Production Build



```bash

npx ng build

```



The production application bundle is generated inside the dist directory.



\## Concepts Covered



\- Angular Services

\- Dependency Injection

\- Injectable Decorator

\- Root Injector

\- Constructor Injection

\- Service Encapsulation

\- CRUD Operations

\- Angular Signals

\- Computed Values

\- Reactive State Management

\- TypeScript Interfaces

\- Immutable State Updates

\- Array Methods

\- FormsModule

\- Two-Way Data Binding

\- Input Validation

\- Component Reusability

\- Separation of Concerns



\## Preparation for REST API Integration



The local service methods correspond to standard REST API operations.



| Angular Service Method | HTTP Method | REST Endpoint |

|---|---|---|

| getStudents() | GET | /students |

| getStudentById(id) | GET | /students/{id} |

| addStudent(student) | POST | /students |

| updateStudent(id, student) | PUT | /students/{id} |

| deleteStudent(id) | DELETE | /students/{id} |



These operations prepare the application for integration with the Spring Boot Student Service in the next exercise.



\## Development Practices



\- Used standalone Angular components.

\- Implemented a root-provided shared service.

\- Used constructor dependency injection.

\- Encapsulated student data inside the service.

\- Returned copies of student objects to prevent accidental mutation.

\- Implemented immutable signal updates.

\- Maintained separate TypeScript, HTML and CSS files.

\- Reused the existing StudentInfo interface.

\- Preserved previous exercise functionality.

\- Implemented responsive layouts using normal CSS.



\## Limitations



\- Student records are stored in memory.

\- Changes are not persisted after refreshing the application.

\- Spring Boot and MySQL integration are not implemented in this exercise.

\- Input validation is primarily implemented in the component.

\- Student registration status remains local to the Student Profile component.

\- The previous StudentList, Parent and LifecycleDemo components retain independent demonstration data.

\- The Student Profile explicitly reloads service data rather than automatically synchronizing all editable fields.

\- Authentication and authorization are not implemented.



\## Screenshots



Application execution screenshots are available in the screenshots directory.



The screenshots demonstrate service generation, dependency injection, CRUD operations, input validation, shared service communication, reactive statistics and production build verification.



\## Result



Angular services and dependency injection were implemented successfully through a Student Management System.



A centralized StudentService was created with all five CRUD methods. The Student Profile and StudentManagement components share student information through dependency injection.



Angular signals and computed values provide reactive student records and statistics, preparing the application for backend REST API integration.



\## Author



Shaik Abdul Kalam Azaad



Wipro TalentNext - Full Stack Development

