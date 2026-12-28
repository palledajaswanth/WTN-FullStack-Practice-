

\# Day 21 - Routing Transitions and NodeJS



\## Overview



This hands-on exercise extends the existing Student

Management System by implementing nested routing,

dynamic routing and programmatic navigation using

React Router.



It also introduces Node.js fundamentals through

independent demonstrations of HTTP servers, modules,

npm, Buffers, Streams and File System operations.



A Node.js HTTP API is implemented to return student

information in JSON format.



\## Objectives



\- Implement nested routing in React.

\- Implement dynamic routing using student IDs.

\- Implement navigation between application pages.

\- Preserve authentication for nested routes.

\- Create a basic Node.js HTTP server.

\- Understand Node.js modules and npm.

\- Demonstrate Buffer operations.

\- Implement File System operations.

\- Understand readable and writable streams.

\- Develop a Node.js JSON API.

\- Test API responses using Postman.



\## Technologies Used



\- React JS

\- JavaScript

\- JSX

\- CSS

\- React Router DOM

\- Context API

\- Node.js

\- npm

\- HTTP Module

\- File System Module

\- Stream Module

\- Buffer

\- JSON

\- Vite

\- ESLint

\- Postman

\- Visual Studio Code



\## Part A - React Routing



\### Exercise 1 - Nested Routing



Nested routes are implemented inside the protected

Student Dashboard route.



The Student component acts as a parent layout

containing the dashboard banner, navigation links

and Outlet component.



The Outlet renders the corresponding child route

without replacing the parent layout.



Child pages include:



\- Dashboard Overview

\- Student List

\- Student Registration

\- Student Profile



\### Dashboard Overview



The dashboard displays statistics calculated

from shared sample student records.



| Statistic | Value |

|-----------|-------|

| Total Students | 5 |

| Departments | 3 |

| Average Marks | 91.8 |

| Passed Students | 5 |



\### Exercise 2 - Dynamic Routing



Dynamic routing is implemented using the student ID

as a URL parameter.



Route:



&#x20;   /students/:id



The useParams() hook retrieves the student ID

from the URL.



The corresponding student is identified using

the shared student data.



Student profiles display:



\- Student ID

\- Student Name

\- Department

\- Marks

\- Pass or Fail Result



Invalid student IDs display a Student Not Found

message.



\### Exercise 3 - Navigation Between Pages



Navigation is implemented using:



\- Link

\- NavLink

\- useNavigate()

\- Outlet

\- useParams()



Student cards contain View Details links that

navigate to individual student profiles.



The dashboard provides programmatic navigation

to the student list and registration pages.



Student profiles provide navigation back to

the student list and dashboard.



\### Protected Nested Routes



All student child routes inherit the authentication

protection of the parent Student Dashboard route.



Unauthenticated users are redirected to Login.



After successful authentication, users are

redirected to the originally requested pathname.



Demo credentials:



&#x20;   Username: student

&#x20;   Password: student123



\## Application Routes



| Route | Description | Access |

|-------|-------------|--------|

| / | Home | Public |

| /students | Dashboard Overview | Protected |

| /students/list | Student Records | Protected |

| /students/register | Registration | Protected |

| /students/:id | Student Profile | Protected |

| /courses | Course Records | Public |

| /about | Application Information | Public |

| /practice | Previous Exercises | Public |

| /login | Authentication | Public |

| \* | Not Found | Public |



\## React Routing Architecture



BrowserRouter

└── AuthProvider

&#x20;   └── App

&#x20;       ├── Header

&#x20;       ├── Navbar

&#x20;       ├── Routes

&#x20;       │   ├── Home

&#x20;       │   ├── ProtectedRoute

&#x20;       │   │   └── Student

&#x20;       │   │       ├── StudentOverview

&#x20;       │   │       ├── StudentList

&#x20;       │   │       ├── StudentRegistrationForm

&#x20;       │   │       └── StudentProfile

&#x20;       │   ├── Courses

&#x20;       │   ├── About

&#x20;       │   ├── Login

&#x20;       │   ├── Practice

&#x20;       │   └── NotFound

&#x20;       └── Footer



\## Part B - Node.js Fundamentals



\### Exercise 4 - Basic HTTP Server



A basic HTTP server is created using the built-in

Node.js HTTP module.



The server listens on port 3001 and returns

a plain text welcome message.



File:



&#x20;   basic-server.js



Execution:



&#x20;   npm run basic



URL:



&#x20;   http://localhost:3001/



\### Exercise 5 - Node.js Fundamentals



\#### Node Modules



Reusable functions are implemented in student.js

and imported into modules-demo.js.



Concepts demonstrated:



\- CommonJS modules

\- require()

\- module.exports

\- Function reusability

\- Student result calculation



Execution:



&#x20;   npm run modules



\#### npm



npm is used to initialize the Node.js project

and configure reusable execution scripts.



The package.json file contains project metadata

and scripts for each demonstration.



\#### Buffers



The Buffer demonstration converts a string

into binary data.



Operations performed:



\- Create Buffer using Buffer.from()

\- Display raw byte representation

\- Determine Buffer length

\- Decode Buffer into a string

\- Convert Buffer into hexadecimal format



Execution:



&#x20;   npm run buffer



Sample output:



&#x20;   Original String: Hello WTN

&#x20;   Buffer Length: 9

&#x20;   Decoded String: Hello WTN

&#x20;   Hexadecimal: 48656c6c6f2057544e



\#### File System



The built-in File System module is used to

read student records from a JSON file.



Operations performed:



\- Read file using readFileSync()

\- Parse JSON using JSON.parse()

\- Display student records

\- Create report using writeFileSync()

\- Append content using appendFileSync()

\- Read generated report



Execution:



&#x20;   npm run file



Generated file:



&#x20;   data/report.txt



Expected report:



&#x20;   Total Students: 5

&#x20;   Report generated successfully.



\#### Streams



Readable and writable streams are implemented

to copy student records between files.



Concepts demonstrated:



\- createReadStream()

\- createWriteStream()

\- Data chunks

\- pipeline()

\- Stream error handling



Execution:



&#x20;   npm run stream



Source file:



&#x20;   data/students.json



Generated file:



&#x20;   data/students-copy.json



\### Exercise 6 - Node.js Student API



A JSON-based HTTP API is developed using

the built-in Node.js HTTP module.



The server reads student information from

students.json and returns JSON responses.



Features:



\- Retrieve all student records.

\- Retrieve student information by ID.

\- Handle invalid student IDs.

\- Handle invalid routes.

\- Reject unsupported HTTP methods.

\- Handle file reading errors.

\- Return appropriate HTTP status codes.



\## Node.js API Endpoints



Base URL:



&#x20;   http://localhost:3001



| Method | Endpoint | Description | Status |

|--------|----------|-------------|--------|

| GET | / | API Information | 200 |

| GET | /students | All Students | 200 |

| GET | /students/101 | Student Details | 200 |

| GET | /students/999 | Invalid Student ID | 404 |

| GET | /abc | Invalid Route | 404 |

| POST | /students | Unsupported Method | 405 |



File reading or JSON parsing failures return

HTTP status 500.



\## Sample API Response



GET /students/101



&#x20;   {

&#x20;       "studentId": 101,

&#x20;       "studentName": "Rahul",

&#x20;       "department": "CSE",

&#x20;       "marks": 95

&#x20;   }



\## Sample Error Response



GET /students/999



&#x20;   {

&#x20;       "message": "Student Not Found",

&#x20;       "studentId": "999"

&#x20;   }



\## Node.js API Architecture



Client / Postman

&#x20;       |

&#x20;       v

Node.js HTTP Server

&#x20;       |

&#x20;       v

Request Method and URL Validation

&#x20;       |

&#x20;       v

File System Module

&#x20;       |

&#x20;       v

students.json

&#x20;       |

&#x20;       v

Student Record Processing

&#x20;       |

&#x20;       v

JSON Response



\## Project Structure



Day-21-Routing-Transitions-and-NodeJS/

├── src/

│   ├── components/

│   ├── context/

│   ├── data/

│   │   └── students.js

│   ├── pages/

│   │   ├── Student.jsx

│   │   ├── Student.css

│   │   ├── StudentOverview.jsx

│   │   ├── StudentOverview.css

│   │   ├── StudentProfile.jsx

│   │   ├── StudentProfile.css

│   │   └── Other Existing Pages

│   ├── App.jsx

│   ├── App.css

│   ├── main.jsx

│   └── index.css

├── public/

├── nodejs-practice/

│   ├── data/

│   │   ├── students.json

│   │   ├── students-copy.json

│   │   └── report.txt

│   ├── basic-server.js

│   ├── student.js

│   ├── modules-demo.js

│   ├── buffer-demo.js

│   ├── file-demo.js

│   ├── stream-demo.js

│   ├── server.js

│   └── package.json

├── screenshots/

├── package.json

├── package-lock.json

├── vite.config.js

├── eslint.config.js

├── index.html

└── README.md



\## React Concepts Used



| Concept | Purpose |

|---------|---------|

| Nested Routes | Organize related child pages |

| Outlet | Render matched child route |

| Dynamic Routing | Display records using URL parameters |

| useParams | Retrieve URL parameters |

| useNavigate | Programmatic navigation |

| NavLink | Active navigation styling |

| Link | Client-side navigation |

| Context API | Shared authentication state |

| ProtectedRoute | Frontend route access control |

| Shared Data Module | Reuse sample student records |



\## Node.js Concepts Used



| Concept | Purpose |

|---------|---------|

| HTTP Module | Create HTTP servers |

| CommonJS | Import and export modules |

| npm | Manage project scripts |

| Buffer | Handle binary data |

| File System | Read and write files |

| Path Module | Construct file paths |

| Streams | Process data in chunks |

| Pipeline | Connect readable and writable streams |

| JSON | Exchange structured data |

| HTTP Status Codes | Represent request outcomes |



\## Test Cases



| Test Case | Expected Result |

|-----------|-----------------|

| Open Student Dashboard | Overview displayed |

| Open Student List | Five student records displayed |

| Open Registration | Registration form displayed |

| View student 101 | Rahul profile displayed |

| View student 102 | Priya profile displayed |

| View student 999 | Student Not Found |

| Access protected profile without login | Redirect to Login |

| Login successfully | Requested profile displayed |

| Start basic HTTP server | Welcome message displayed |

| Execute module script | Student details displayed |

| Execute Buffer script | Binary and decoded data displayed |

| Execute file script | Report generated |

| Execute stream script | JSON file copied |

| GET /students | 200 OK |

| GET /students/101 | 200 OK |

| GET /students/999 | 404 Not Found |

| GET /abc | 404 Not Found |

| POST /students | 405 Method Not Allowed |



\## Execution



\### React Application



Install dependencies:



&#x20;   npm install



Start development server:



&#x20;   npm run dev



Open:



&#x20;   http://localhost:5173/



Check code quality:



&#x20;   npm run lint



Generate production build:



&#x20;   npm run build



\### Node.js Application



Navigate to the Node.js practice folder:



&#x20;   cd nodejs-practice



Run the basic HTTP server:



&#x20;   npm run basic



Stop the basic server using Ctrl+C.



Run the individual demonstrations:



&#x20;   npm run modules

&#x20;   npm run buffer

&#x20;   npm run file

&#x20;   npm run stream



Start the Student API server:



&#x20;   npm start



Open:



&#x20;   http://localhost:3001/students



No external Node.js packages are required.



\## Troubleshooting



\### MODULE\_NOT\_FOUND



This error occurs when Node.js cannot locate

the requested JavaScript file or module.



Verify that the filename matches the npm script

and that the file exists in the correct folder.



\### EADDRINUSE



This error occurs when the requested port

is already occupied.



Stop the previous server before starting

another server on the same port.



\## Concepts Learned



\- Nested routing

\- Dynamic routing

\- URL parameters

\- Parent and child route relationships

\- Programmatic navigation

\- Protected nested routes

\- Shared data modules

\- Node.js runtime

\- CommonJS module system

\- npm scripts

\- HTTP server creation

\- Binary data handling

\- File System operations

\- Readable and writable streams

\- JSON API development

\- HTTP status codes

\- API testing using Postman



\## Notes and Limitations



The React application and Node.js server are

independent educational demonstrations.



React uses static sample student data.



The Node.js API uses JSON file-based storage

and supports read-only operations.



A passing threshold of 40 marks is assumed

for the sample student records.



Synchronous File System operations are used

for educational simplicity.



Authentication remains a frontend demonstration

using Context API.



Spring Boot REST API and MySQL integration

will be performed in the next exercise.



\## Screenshots



Implementation, execution and API testing

screenshots are available in the screenshots

folder.



\## Result



Nested routing, dynamic routing and navigation

were implemented in the Student Management System.



Node.js fundamentals including modules, npm,

Buffers, Streams and File System operations

were demonstrated.



A basic HTTP server and a JSON-based Student API

were developed as independent Node.js exercises.



\## Author



Shaik Abdul Kalam Azaad



Wipro TalentNext - Full Stack Development



