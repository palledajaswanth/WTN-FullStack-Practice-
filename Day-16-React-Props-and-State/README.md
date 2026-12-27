

\# Day 16 - React Props and State



\## Overview



This hands-on exercise demonstrates React props and

state management using the Student Management System.

Interactive functionality is implemented using the

useState hook.



\## Objectives



\- Pass student information using props.

\- Develop a counter application using useState.

\- Develop a marks calculator.

\- Calculate total marks and average.

\- Display Pass or Fail results.

\- Implement real-time student search using state.

\- Perform input validation and conditional rendering.



\## Technologies Used



\- React JS

\- JavaScript

\- JSX

\- CSS

\- Vite

\- ESLint

\- Node.js

\- npm

\- Visual Studio Code



\## Exercises Implemented



\### Exercise 1 - StudentCard Using Props



The reusable StudentCard component receives the

following individual props:



\- Student ID

\- Student Name

\- Department

\- Marks



StudentCard passes the required information to

the StudentDetails component.



\### Exercise 2 - Counter Application



The counter application uses the useState hook

to maintain and update the counter value.



Features:



\- Increase counter

\- Decrease counter

\- Reset counter

\- Dynamic UI updates



\### Exercise 3 - Marks Calculator



The marks calculator accepts marks for three subjects.



Features:



\- Calculate total marks out of 300.

\- Calculate average percentage.

\- Display PASS or FAIL.

\- Validate marks between 0 and 100.

\- Reset input fields and results.



A student passes when all three subject marks

are greater than or equal to 40.



\### Exercise 4 - Student Search



The StudentList component implements real-time

search functionality using useState and filter().



Search criteria:



\- Student ID

\- Student Name

\- Department



The search is case-insensitive and displays the

number of matching student records.



\## Component Architecture



App

├── Header

├── StudentList

│   └── StudentCard

│       └── StudentDetails

├── Counter

├── MarksCalculator

└── Footer



\## Project Structure



src/

├── components/

│   ├── Header.jsx

│   ├── Header.css

│   ├── Footer.jsx

│   ├── Footer.css

│   ├── StudentList.jsx

│   ├── StudentList.css

│   ├── StudentCard.jsx

│   ├── StudentCard.css

│   ├── StudentDetails.jsx

│   ├── StudentDetails.css

│   ├── Counter.jsx

│   ├── Counter.css

│   ├── MarksCalculator.jsx

│   ├── MarksCalculator.css

│   ├── Welcome.jsx

│   └── Welcome.css

├── App.jsx

├── App.css

├── index.css

└── main.jsx



\## Props vs State



| Props | State |

|-------|-------|

| Read-only data | Updated using setter functions |

| Passed from parent | Managed within component |

| Supports reusability | Supports interactivity |

| Example: studentName | Example: count |



\## Test Cases



\### Counter



| Operation | Expected Output |

|-----------|-----------------|

| Initial value | 0 |

| Increase | 1 |

| Decrease from 1 | 0 |

| Reset | 0 |



\### Marks Calculator



| Marks | Total | Average | Result |

|-------|-------|---------|--------|

| 80, 90, 85 | 255 | 85.00% | PASS |

| 40, 40, 40 | 120 | 40.00% | PASS |

| 30, 80, 90 | 200 | 66.67% | FAIL |

| 100, 100, 100 | 300 | 100.00% | PASS |

| 120, 80, 90 | Invalid | Invalid | Error |

| -10, 80, 90 | Invalid | Invalid | Error |



\### Student Search



| Search Input | Expected Output |

|--------------|-----------------|

| Empty | All five students |

| Rahul | Rahul |

| CSE | Three students |

| 102 | Priya |

| rahul | Rahul |

| XYZ | No students found |



\## Execution



Install dependencies:



&#x20;   npm install



Start the development server:



&#x20;   npm run dev



Open http://localhost:5173/ or the URL displayed

in the terminal.



Check code quality:



&#x20;   npm run lint



Generate production build:



&#x20;   npm run build



\## Concepts Learned



\- React props

\- Props destructuring

\- Parent-to-child data communication

\- useState hook

\- State updates and re-rendering

\- Controlled input components

\- Event handling

\- Conditional rendering

\- Array filtering

\- Form input validation

\- Component reusability



\## Output



The application displays student records with search

functionality, an interactive counter and a marks

calculator with input validation and result generation.



Student records are static sample data. Backend and

database integration are not included in this exercise.



\## Screenshots



Implementation and execution screenshots are available

in the screenshots folder.



\## Result



React props and state management were implemented

to develop an interactive Student Management System

using reusable functional components.



\## Author



Shaik Abdul Kalam Azaad



Wipro TalentNext - Full Stack Development



