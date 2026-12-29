\# Day 30 - Angular Routing and REST API Integration



\## Overview



This hands-on exercise demonstrates Angular Routing and REST API integration through a full-stack Student Management System.



The existing Angular application was enhanced with page navigation, dynamic routing, HttpClient, backend communication, persistent student records, loading states and error handling.



The Angular frontend communicates with the existing Spring Boot Student Service, which retrieves and stores student information in MySQL using Spring Data JPA.



\## Objectives



\- Understand Angular Routing.

\- Configure application routes.

\- Implement RouterLink and RouterOutlet.

\- Implement dynamic routing using route parameters.

\- Configure Angular HttpClient.

\- Connect Angular with Spring Boot REST APIs.

\- Retrieve student records from MySQL.

\- Implement student registration and deletion.

\- Implement loading states and error handling.

\- Understand asynchronous HTTP communication.

\- Preserve previous Angular exercises.



\## Technologies Used



\### Frontend



\- Angular

\- Angular CLI

\- TypeScript

\- Angular Router

\- Angular HttpClient

\- Angular Signals

\- RxJS Observables

\- FormsModule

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

&#x20;   A\[Angular Frontend - Port 4200]

&#x20;   B\[Angular Router]

&#x20;   C\[Angular Page Components]

&#x20;   D\[StudentApiService]

&#x20;   E\[HttpClient]

&#x20;   F\[Angular Development Proxy]

&#x20;   G\[Spring Boot Student Service - Port 8081]

&#x20;   H\[Student Controller]

&#x20;   I\[Student Service]

&#x20;   J\[Student Repository]

&#x20;   K\[(MySQL - studentdb\_ms)]



&#x20;   A --> B

&#x20;   B --> C

&#x20;   C --> D

&#x20;   D --> E

&#x20;   E --> F

&#x20;   F --> G

&#x20;   G --> H

&#x20;   H --> I

&#x20;   I --> J

&#x20;   J --> K

```



\## Backend Configuration



The existing Student Service developed during the Spring Boot microservices exercises is reused.



| Configuration | Value |

|---|---|

| Application | student-service |

| Backend port | 8081 |

| Angular port | 4200 |

| Database | studentdb\_ms |

| Database port | 3306 |

| Database engine | MySQL |

| API endpoint | /students |



The application uses a lightweight standalone backend configuration to reduce system resource consumption.



Eureka Server, API Gateway, Course Service, Marks Service and Kafka are not required for this exercise.



\### Program Arguments



```text

\--eureka.client.enabled=false --spring.kafka.producer.properties.max.block.ms=2000

```



\### JVM Arguments



```text

\-Xms64m -Xmx256m

```



The database password is supplied using the DB\_PASSWORD environment variable.



Kafka event publishing can be temporarily disabled when executing the Student Service independently without a Kafka broker. It should be restored when running the complete microservices architecture.



\## Exercises Implemented



\### Exercise 1 - Configure Angular Routes



Created the following application routes.



| Route | Component | Purpose |

|---|---|---|

| / | Redirect | Redirects to Home |

| /home | HomePage | Application home page |

| /students | StudentsPage | Displays student records |

| /students/:id | StudentDetails | Displays individual student details |

| /add-student | AddStudent | Student registration |

| \*\* | NotFound | Handles invalid routes |



Route configuration is maintained in app.routes.ts.



```typescript

export const routes: Routes = \[

&#x20;   {

&#x20;       path: '',

&#x20;       redirectTo: 'home',

&#x20;       pathMatch: 'full'

&#x20;   },

&#x20;   {

&#x20;       path: 'home',

&#x20;       component: HomePage

&#x20;   },

&#x20;   {

&#x20;       path: 'students',

&#x20;       component: StudentsPage

&#x20;   },

&#x20;   {

&#x20;       path: 'students/:id',

&#x20;       component: StudentDetails

&#x20;   },

&#x20;   {

&#x20;       path: 'add-student',

&#x20;       component: AddStudent

&#x20;   },

&#x20;   {

&#x20;       path: '\*\*',

&#x20;       component: NotFound

&#x20;   }

];

```



\### Exercise 2 - Implement RouterLink and RouterOutlet



RouterLink is used to navigate between Angular pages without performing a complete browser page reload.



```html

<a routerLink="/home">Home</a>



<a routerLink="/students">Students</a>



<a routerLink="/add-student">Add Student</a>

```



RouterOutlet displays the component associated with the currently active route.



```html

<router-outlet></router-outlet>

```



RouterLinkActive highlights the active navigation link.



```html

<a

&#x20;   routerLink="/students"

&#x20;   routerLinkActive="active">



&#x20;   Students



</a>

```



\### Exercise 3 - Implement Dynamic Routing



Dynamic routing is implemented using student IDs.



```typescript

{

&#x20;   path: 'students/:id',

&#x20;   component: StudentDetails

}

```



The student details page is accessed using a dynamic RouterLink.



```html

<a \[routerLink]="\['/students', student.studentId]">

&#x20;   View

</a>

```



ActivatedRoute is used to retrieve the student ID from the URL.



```typescript

const id = Number(params.get('id'));

```



The route parameter is validated before requesting student information from the backend.



RxJS switchMap is used to retrieve the appropriate student when the route parameter changes.



\### Exercise 4 - Implement HttpClient Integration



HttpClient is configured in app.config.ts.



```typescript

import { provideHttpClient } from '@angular/common/http';

```



```typescript

providers: \[

&#x20;   provideBrowserGlobalErrorListeners(),

&#x20;   provideRouter(routes),

&#x20;   provideHttpClient()

]

```



Created a separate StudentApiService for REST API communication.



```typescript

@Injectable({

&#x20;   providedIn: 'root'

})

export class StudentApiService {



&#x20;   private apiUrl = '/api/students';



&#x20;   constructor(private http: HttpClient) {



&#x20;   }



}

```



The existing Day-29 StudentService remains available for local service and dependency injection demonstrations.



\### Exercise 5 - Display Student Records from MySQL



Student records are retrieved from the Spring Boot backend using HTTP GET requests.



```typescript

getStudents(): Observable<StudentInfo\[]> {



&#x20;   return this.http

&#x20;       .get<StudentInfo\[]>(this.apiUrl)

&#x20;       .pipe(catchError(this.handleError));



}

```



The StudentsPage component subscribes to the Observable and stores the returned records using an Angular signal.



```typescript

students = signal<StudentInfo\[]>(\[]);

```



```typescript

this.studentApi.getStudents().subscribe({



&#x20;   next: data => {



&#x20;       this.students.set(data);

&#x20;       this.loading.set(false);



&#x20;   },



&#x20;   error: error => {



&#x20;       this.error.set(error.message);

&#x20;       this.loading.set(false);



&#x20;   }



});

```



Student records displayed in the Angular application originate from the MySQL database rather than a hardcoded frontend array.



\### Exercise 6 - Implement Loading and Error Handling



Angular signals are used to maintain asynchronous request states.



```typescript

loading = signal(false);



error = signal('');



message = signal('');

```



The loading indicator is displayed while an HTTP request is being processed.



```html

@if (loading()) {



&#x20;   <div class="loading">



&#x20;       <div class="spinner"></div>



&#x20;       <p>Loading student records from backend...</p>



&#x20;   </div>



}

```



Error messages are displayed when the backend request fails.



A Retry button allows the user to request student records again after the backend becomes available.



\## Angular Proxy Configuration



Created proxy.conf.json in the Angular project root.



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



The development proxy forwards Angular requests to the Spring Boot backend.



| Angular Request | Backend Request |

|---|---|

| /api/students | http://localhost:8081/students |

| /api/students/101 | http://localhost:8081/students/101 |



The proxy configuration is registered inside angular.json.



```json

"options": {

&#x20;   "proxyConfig": "proxy.conf.json"

}

```



This configuration avoids cross-origin issues during local development.



\## REST API Operations



| Service Method | HTTP Method | Backend Endpoint |

|---|---|---|

| getStudents() | GET | /students |

| getStudentById(id) | GET | /students/{id} |

| addStudent(student) | POST | /students |

| updateStudent(id, student) | PUT | /students/{id} |

| deleteStudent(id) | DELETE | /students/{id} |



All five REST API methods are implemented in StudentApiService.



The frontend provides student retrieval, registration and deletion functionality. The student editing interface will be implemented during the remaining Angular exercises.



\## Student Data Model



Reused the StudentInfo interface.



```typescript

export interface StudentInfo {



&#x20;   studentId: number;



&#x20;   studentName: string;



&#x20;   department: string;



&#x20;   email: string;



&#x20;   marks: number;



}

```



\## StudentApiService Implementation



\### Retrieve All Students



```typescript

getStudents(): Observable<StudentInfo\[]> {



&#x20;   return this.http

&#x20;       .get<StudentInfo\[]>(this.apiUrl)

&#x20;       .pipe(catchError(this.handleError));



}

```



\### Retrieve Student by ID



```typescript

getStudentById(id: number): Observable<StudentInfo> {



&#x20;   return this.http

&#x20;       .get<StudentInfo>(`${this.apiUrl}/${id}`)

&#x20;       .pipe(catchError(this.handleError));



}

```



\### Register Student



```typescript

addStudent(student: StudentInfo): Observable<StudentInfo> {



&#x20;   return this.http

&#x20;       .post<StudentInfo>(this.apiUrl, student)

&#x20;       .pipe(catchError(this.handleError));



}

```



\### Update Student



```typescript

updateStudent(

&#x20;   id: number,

&#x20;   student: StudentInfo

): Observable<StudentInfo> {



&#x20;   return this.http

&#x20;       .put<StudentInfo>(`${this.apiUrl}/${id}`, student)

&#x20;       .pipe(catchError(this.handleError));



}

```



\### Delete Student



```typescript

deleteStudent(id: number): Observable<string> {



&#x20;   return this.http

&#x20;       .delete(`${this.apiUrl}/${id}`, {

&#x20;           responseType: 'text'

&#x20;       })

&#x20;       .pipe(catchError(this.handleError));



}

```



\## Application Pages



\### Home Page



\- Application introduction.

\- Full-stack technology overview.

\- Navigation to student records.

\- Navigation to student registration.

\- Previous Angular exercises.



\### Student Records Page



\- Student records retrieved from MySQL.

\- Total student count.

\- Passed student count.

\- Failed student count.

\- Student search functionality.

\- Refresh records.

\- Individual student details navigation.

\- Student deletion with confirmation.

\- Loading indicator.

\- Error handling and retry functionality.



\### Student Details Page



\- Dynamic route parameter.

\- Student ID.

\- Student name.

\- Department.

\- Email address.

\- Academic marks.

\- Grade.

\- Academic performance progress bar.

\- Pass or fail status.

\- Navigation back to student records.



\### Add Student Page



\- Student registration form.

\- Two-way data binding.

\- Input validation.

\- HTTP POST request.

\- Saving state.

\- Backend error handling.

\- Automatic navigation after successful registration.



\### Not Found Page



\- Wildcard route handling.

\- 404 error message.

\- Navigation back to Home.



\## Input Validation



| Field | Validation |

|---|---|

| Student ID | Positive integer within Java integer range |

| Student Name | Required |

| Department | Valid department selection |

| Email | Valid email format |

| Marks | Numeric value between 0 and 100 |



Backend validation and database constraints provide additional protection against invalid or duplicate records.



\## Error Handling



Centralized HTTP error handling is implemented using RxJS catchError.



| HTTP Status | Meaning |

|---|---|

| 0 | Network or connection failure |

| 400 | Invalid request |

| 404 | Student or endpoint not found |

| 409 | Conflict, such as duplicate student ID |

| 500 | Internal server error |

| 502 | Bad gateway |

| 503 | Service unavailable |

| 504 | Gateway timeout |



The exact HTTP status depends on the backend exception handling and development proxy response.



Backend error messages are displayed when available.



\## Dynamic Routing Flow



```mermaid

sequenceDiagram

&#x20;   participant U as User

&#x20;   participant R as Angular Router

&#x20;   participant C as StudentDetails

&#x20;   participant S as StudentApiService

&#x20;   participant B as Spring Boot

&#x20;   participant D as MySQL



&#x20;   U->>R: Navigate to students/101

&#x20;   R->>C: Load StudentDetails

&#x20;   C->>C: Retrieve and validate route ID

&#x20;   C->>S: getStudentById(101)

&#x20;   S->>B: GET /students/101

&#x20;   B->>D: Retrieve student

&#x20;   D-->>B: Student record

&#x20;   B-->>S: JSON response

&#x20;   S-->>C: Observable response

&#x20;   C-->>U: Display student details

```



\## Student Registration Flow



```mermaid

sequenceDiagram

&#x20;   participant U as User

&#x20;   participant A as Angular Form

&#x20;   participant S as StudentApiService

&#x20;   participant B as Spring Boot

&#x20;   participant D as MySQL



&#x20;   U->>A: Enter student information

&#x20;   A->>A: Validate input

&#x20;   A->>S: addStudent

&#x20;   S->>B: POST /students

&#x20;   B->>D: Save student

&#x20;   D-->>B: Saved record

&#x20;   B-->>S: JSON response

&#x20;   S-->>A: Registration successful

&#x20;   A-->>U: Navigate to Student Records

```



\## Project Structure



```text

Day-30-Angular-Routing-and-REST-API-Integration/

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



| File or Directory | Description |

|---|---|

| pages/home-page | Application home page |

| pages/students-page | Backend student records |

| pages/student-details | Dynamic student details |

| pages/add-student | Student registration |

| pages/not-found | Invalid route handling |

| services/student-api.ts | HTTP REST API service |

| app.routes.ts | Angular route configuration |

| app.config.ts | HttpClient configuration |

| app.ts | Root component integration |

| app.html | Navigation and RouterOutlet |

| app.css | Navigation styling |

| proxy.conf.json | Development proxy |

| angular.json | Proxy registration |



\## Execution Procedure



\### Step 1 - Start MySQL



Connect to the existing MySQL database.



```sql

USE studentdb\_ms;



SELECT \* FROM student;

```



\### Step 2 - Start Spring Boot



Run the existing Student Service project from the backend microservices exercises.



Configure DB\_PASSWORD and the standalone program arguments.



Verify the REST API:



```text

http://localhost:8081/students

```



\### Step 3 - Install Angular Dependencies



```bash

npm install

```



\### Step 4 - Start Angular



```bash

npx ng serve -o

```



Alternatively:



```bash

npx ng serve --proxy-config proxy.conf.json -o

```



\### Step 5 - Verify Angular Proxy



```text

http://localhost:4200/api/students

```



\### Step 6 - Open Application



```text

http://localhost:4200/home

```



Navigate between Home, Students and Add Student pages.



\## Sample Student Registration Data



```json

{

&#x20;   "studentId": 3001,

&#x20;   "studentName": "Naveen",

&#x20;   "department": "CSE",

&#x20;   "email": "naveen@example.com",

&#x20;   "marks": 94

}

```



Use an unused student ID when performing registration tests.



\## MySQL Database Verification



Retrieve all student records.



```sql

USE studentdb\_ms;



SELECT \* FROM student;

```



Verify a newly registered student.



```sql

SELECT \*

FROM student

WHERE student\_id = 3001;

```



Verify student deletion by executing the same query after deleting the test record.



\## Testing Scenarios



| Test Case | Expected Result |

|---|---|

| Open root URL | Redirect to Home |

| Navigate to Home | Home page displayed |

| Navigate to Students | Backend student records displayed |

| Navigate to Add Student | Registration form displayed |

| Click View Student | Dynamic student details displayed |

| Enter invalid route ID | Invalid Student ID message |

| Retrieve nonexistent student | Student not found error |

| Register valid student | Student saved in MySQL |

| Register duplicate ID | Backend error displayed |

| Enter invalid email | Validation error |

| Enter invalid marks | Validation error |

| Search student records | Matching records displayed |

| Refresh records | Latest backend data displayed |

| Delete test student | Record removed from MySQL |

| Cancel deletion | Student retained |

| Refresh browser | Persistent records retained |

| Slow network request | Loading indicator displayed |

| Stop backend | Connection error displayed |

| Restart backend and retry | Student records loaded |

| Navigate to unknown route | 404 page displayed |

| View previous exercises | Existing demonstrations displayed |

| Production build | Application bundle generated |



\## Error Encountered and Resolution



\### Angular CLI Merge Conflict



The add-student component generation command was accidentally executed twice.



```bash

ng generate component pages/add-student --skip-tests

```



The second execution reported:



```text

A merge conflicted on path "/src/app/pages/add-student/add-student.ts".

```



\### Root Cause



The component files had already been successfully generated during the first execution.



Angular CLI prevented the duplicate generation from overwriting the existing component files.



\### Resolution



The existing add-student component files were retained.



The remaining NotFound component and StudentApiService were generated separately.



No forced overwrite or component deletion was required.



\## Day 29 vs Day 30



| Day 29 | Day 30 |

|---|---|

| Local StudentService | HTTP-based StudentApiService |

| In-memory records | MySQL records |

| Synchronous operations | Asynchronous HTTP operations |

| Angular signals | Signals and RxJS Observables |

| Single-page demonstrations | Route-based navigation |

| Temporary data | Persistent database storage |

| No backend required | Spring Boot backend integration |



\## Production Build



```bash

npx ng build

```



The production application bundle is generated inside the dist directory.



\## Concepts Covered



\- Angular Routing

\- Routes Configuration

\- RouterLink

\- RouterLinkActive

\- RouterOutlet

\- ActivatedRoute

\- Dynamic Routing

\- Route Parameters

\- Programmatic Navigation

\- Wildcard Routes

\- HttpClient

\- REST API Integration

\- HTTP Methods

\- JSON Communication

\- RxJS Observables

\- Subscribe

\- CatchError

\- SwitchMap

\- Dependency Injection

\- Angular Signals

\- Loading States

\- Error Handling

\- Development Proxy

\- Database Persistence

\- Full-Stack Application Architecture



\## Development Practices



\- Reused the existing Spring Boot backend.

\- Maintained separate frontend and backend layers.

\- Implemented a reusable HTTP service.

\- Used standalone Angular components.

\- Maintained separate TypeScript, HTML and CSS files.

\- Reused the existing StudentInfo interface.

\- Implemented centralized HTTP error handling.

\- Preserved previous Angular exercises.

\- Used a lightweight backend configuration.

\- Avoided storing database credentials in frontend code.



\## Limitations



\- The Angular proxy is intended for local development.

\- Production deployment requires an appropriate reverse proxy or backend URL and CORS configuration.

\- Eureka and API Gateway are not used in this standalone configuration.

\- Kafka event publishing may be temporarily disabled during independent backend execution.

\- The update REST API method is implemented, but the frontend editing interface is reserved for subsequent exercises.

\- Previous Angular demonstrations retain their local sample data.

\- Authentication and authorization are not implemented.

\- Angular Material components will be introduced in the final Angular exercise.



\## Screenshots



The screenshots directory contains application execution evidence covering routing, backend connectivity, MySQL records, REST API requests, student registration, deletion, dynamic routing, loading states and error handling.



\## Result



Angular Routing and REST API integration were successfully implemented through a full-stack Student Management System.



The Angular application communicates with the Spring Boot Student Service using HttpClient and retrieves persistent student records from MySQL.



Dynamic routing, student registration, deletion, loading indicators and error handling were implemented, preparing the application for advanced Angular Forms and Angular Material integration.



\## Author



Shaik Abdul Kalam Azaad



Wipro TalentNext - Full Stack Development

