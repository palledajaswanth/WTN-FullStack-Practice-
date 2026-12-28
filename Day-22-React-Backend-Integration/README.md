\# Day 22 - ReactJS Evaluation and Backend Integration



\## Overview



This hands-on exercise demonstrates the integration of a React Student Management application with Spring Boot REST APIs and a MySQL database.



The application supports student registration, retrieval, updating, deletion, searching, dynamic routing, form validation, loading indicators and backend error handling.



This exercise completes the ReactJS Student Management mini-project developed incrementally from Day 14 to Day 22.



\## Objectives



\- Connect React frontend with Spring Boot REST APIs.

\- Implement complete Student CRUD operations.

\- Retrieve student records from MySQL.

\- Implement student searching and filtering.

\- Implement reusable registration and update forms.

\- Handle asynchronous API requests.

\- Display loading indicators and error messages.

\- Implement dynamic and protected routing.

\- Complete the ReactJS mini-project.



\## Technologies Used



\- React JS

\- JavaScript

\- JSX

\- CSS

\- React Router DOM

\- Context API

\- Fetch API

\- Vite

\- Node.js

\- npm

\- Spring Boot

\- Spring Data JPA

\- Java 21

\- MySQL

\- Git and GitHub



\## Application Architecture



```mermaid

flowchart TD

&#x20;   A\[React Frontend - Port 5173]

&#x20;   B\[Vite Proxy]

&#x20;   C\[Spring Boot Student Service - Port 8081]

&#x20;   D\[Student Controller]

&#x20;   E\[Student Service]

&#x20;   F\[Student Repository]

&#x20;   G\[(MySQL - studentdb\_ms)]



&#x20;   A --> B

&#x20;   B --> C

&#x20;   C --> D

&#x20;   D --> E

&#x20;   E --> F

&#x20;   F --> G

```



\## Features Implemented



\### 1. Student Dashboard



\- Total number of students.

\- Total number of departments.

\- Average student marks.

\- Number of passed students.

\- Statistics calculated from backend records.



\### 2. Student Registration



\- Register new students through REST APIs.

\- Validate student information.

\- Store student records in MySQL.

\- Display success and error messages.



\### 3. Student Records



\- Retrieve student records from Spring Boot.

\- Display records in a responsive table.

\- Provide View, Edit and Delete operations.

\- Refresh student records.



\### 4. Student Profile



\- Retrieve individual student information.

\- Implement dynamic routing using student ID.

\- Display student details and academic result.



\### 5. Student Update



\- Retrieve existing student information.

\- Populate the update form.

\- Modify student details using PUT requests.

\- Persist updated information in MySQL.



\### 6. Student Delete



\- Display deletion confirmation.

\- Delete student records using REST APIs.

\- Update the displayed student list.



\### 7. Student Search



Search student records using:



\- Student ID

\- Student Name

\- Department

\- Email Address



\### 8. Loading and Error Handling



\- Display loading indicators during API requests.

\- Handle backend errors.

\- Display meaningful error messages.

\- Provide retry functionality for student records.

\- Handle unavailable backend services.



\## REST API Endpoints



| Method | Endpoint | Description |

|---|---|---|

| GET | /students | Retrieve all students |

| GET | /students/{id} | Retrieve student by ID |

| POST | /students | Register a student |

| PUT | /students/{id} | Update student details |

| DELETE | /students/{id} | Delete student |



Backend Base URL:



http://localhost:8081



Frontend Base URL:



http://localhost:5173



Frontend API requests use the Vite proxy to communicate with Student Service.



\## Application Routes



| Route | Description |

|---|---|

| / | Home Page |

| /login | Login Page |

| /students | Student Dashboard |

| /students/list | Student Records |

| /students/register | Student Registration |

| /students/:id | Student Profile |

| /students/edit/:id | Student Update |

| /courses | Course Information |

| /about | About Page |

| /practice | Previous React Exercises |



\## Important Files



```text

src/

├── components/

│   ├── ApiStatus.jsx

│   ├── Header.jsx

│   ├── Navbar.jsx

│   ├── Footer.jsx

│   └── ProtectedRoute.jsx

├── context/

│   ├── AuthContext.js

│   ├── AuthProvider.jsx

│   └── useAuth.js

├── pages/

│   ├── Student.jsx

│   ├── StudentOverview.jsx

│   ├── StudentRecords.jsx

│   ├── StudentRecords.css

│   ├── StudentForm.jsx

│   ├── StudentForm.css

│   └── StudentProfile.jsx

├── services/

│   ├── api.js

│   └── studentService.js

├── App.jsx

└── main.jsx

```



Previous React hands-on exercise files are also retained.



\## Form Validation



\- Student ID must be a positive integer.

\- Student name must not be empty.

\- Department selection is mandatory.

\- Email address must have a valid format.

\- Marks must be between 0 and 100.

\- Duplicate student IDs are handled by the backend.



\## Execution Procedure



\### Backend



1\. Start MySQL Server.

2\. Open the Student Service developed during the backend hands-on exercises.

3\. Configure the DB\_PASSWORD environment variable.

4\. Disable Eureka registration for standalone execution.

5\. Start Student Service on port 8081.

6\. Verify the REST API at http://localhost:8081/students.



\### Frontend



Install dependencies:



```bash

npm install

```



Start the React application:



```bash

npm run dev

```



Open:



http://localhost:5173



\### Demonstration Login



Username: student



Password: student123



These credentials are used for frontend authentication demonstration only.



\## Sample Student Request



```json

{

&#x20;   "studentId": 2202,

&#x20;   "studentName": "Azaad",

&#x20;   "department": "CSE",

&#x20;   "email": "azaad2202@example.com",

&#x20;   "marks": 95

}

```



\## Database Verification



```sql

USE studentdb\_ms;



SELECT \* FROM student;



SELECT \* FROM student

WHERE student\_id = 2202;

```



\## Testing Scenarios



| Test Case | Expected Result |

|---|---|

| Register valid student | Student saved in MySQL |

| Retrieve all students | Student records displayed |

| Retrieve student by ID | Student profile displayed |

| Update student | Modified details persisted |

| Delete student | Student removed |

| Search student | Matching records displayed |

| Invalid email | Validation error |

| Invalid marks | Validation error |

| Duplicate student ID | Backend rejection |

| Invalid student ID | Not Found response |

| Backend unavailable | Error message displayed |

| Backend restarted | Records loaded after retry |



\## Build Verification



```bash

npm run lint -- --ignore-pattern "nodejs-practice/\*\*"

npm run build

```



\## Concepts Covered



\- REST API Integration

\- Fetch API

\- Asynchronous JavaScript

\- Async and Await

\- HTTP Methods

\- React Hooks

\- useState

\- useEffect

\- useParams

\- useNavigate

\- Context API

\- Protected Routes

\- Nested Routing

\- Dynamic Routing

\- Controlled Components

\- Form Validation

\- Error Handling

\- Loading States

\- Client-side Filtering

\- Database Persistence



\## Execution Environment and Limitations



To reduce local system memory consumption, the React application communicates directly with Student Service instead of the API Gateway.



Eureka Server, Course Service, Marks Service and Kafka are not required for this standalone Student CRUD demonstration.



Kafka event publishing may be temporarily bypassed during standalone registration testing and must be restored for complete event-driven microservices execution.



The Courses page uses sample records. Authentication is a frontend demonstration rather than production-level backend security.



The Vite proxy is intended for local development.



\## Screenshots



Application execution screenshots are available in the screenshots directory.



\## Result



The React Student Management mini-project was successfully implemented with Spring Boot REST API integration, Student CRUD operations, searching, validation, dynamic routing, loading indicators and error handling.



\## Author



Shaik Abdul Kalam Azaad



Wipro TalentNext - Full Stack Development

