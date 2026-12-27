

\# Day 18 - Composable Components and Form Handling



\## Overview



This hands-on exercise extends the existing Student

Management System by implementing reusable registration

forms using controlled and uncontrolled React components.



The application demonstrates component composition,

form handling, input validation and displaying

submitted student information.



\## Objectives



\- Create reusable form components.

\- Implement controlled components using useState.

\- Implement uncontrolled components using useRef.

\- Retrieve form values using FormData.

\- Implement required field validation.

\- Validate email addresses and roll numbers.

\- Display submitted student details.

\- Implement form reset functionality.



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



\### Exercise 1 - Reusable Student Registration Form



A reusable student registration form is developed

with the following fields:



\- Student Name

\- Roll Number

\- Email

\- Department

\- Gender



The FormInput component is reused to render input

fields, labels and validation messages.



\### Exercise 2 - Controlled Components



The ControlledForm component demonstrates:



\- Form state management using useState.

\- Input value binding.

\- onChange event handling.

\- Controlled select elements.

\- Controlled radio buttons.

\- Dynamic state updates.

\- Form submission and reset.



React state acts as the source of truth for

all form input values.



\### Exercise 3 - Uncontrolled Components



The UncontrolledForm component demonstrates:



\- Accessing form elements using useRef.

\- Retrieving input values using FormData.

\- Using defaultValue for input fields.

\- DOM-managed input values.

\- Form submission and reset.



The DOM maintains input values instead of

maintaining separate React state for every field.



\### Exercise 4 - Form Validation



A reusable validateStudent function is implemented

and shared between both registration forms.



| Field | Validation |

|-------|------------|

| Student Name | Required |

| Roll Number | Required, 3 to 15 numeric digits |

| Email | Required, valid email format |

| Department | Selection required |

| Gender | Selection required |



Validation messages are displayed below the

corresponding form fields.



\### Exercise 5 - Display Submitted Student Details



The RegistrationDetails component displays:



\- Student Name

\- Roll Number

\- Email

\- Department

\- Gender



Submitted information is displayed only after

successful validation.



\## Component Architecture



App

├── Header

├── StudentRegistrationForm

│   ├── ControlledForm

│   │   ├── FormInput

│   │   └── RegistrationDetails

│   └── UncontrolledForm

│       ├── FormInput

│       └── RegistrationDetails

├── StudentList

├── Counter

├── MarksCalculator

├── EventDemo

├── RefDemo

├── LifecycleDemo

└── Footer



\## New Files



src/components/

├── FormInput.jsx

├── FormInput.css

├── RegistrationDetails.jsx

├── RegistrationDetails.css

├── ControlledForm.jsx

├── UncontrolledForm.jsx

├── StudentRegistrationForm.jsx

├── StudentRegistrationForm.css

└── validateStudent.js



\## Controlled vs Uncontrolled Components



| Controlled | Uncontrolled |

|------------|--------------|

| React manages input values | DOM manages input values |

| Uses useState | Can use useRef |

| Uses value and onChange | Uses defaultValue |

| State updates cause re-rendering | Typing requires no state update |

| Values retrieved from state | Values retrieved using FormData |



\## React Concepts Used



| Concept | Purpose |

|---------|---------|

| useState | Manage form values and errors |

| useRef | Access uncontrolled form elements |

| Props | Pass data to reusable components |

| FormData | Retrieve submitted form values |

| onChange | Handle input changes |

| onSubmit | Handle form submission |

| Conditional Rendering | Display errors and results |

| Component Composition | Reuse smaller components |



\## Test Cases



| Test Case | Expected Result |

|-----------|-----------------|

| Submit valid student details | Details displayed |

| Submit empty form | Required field errors |

| Enter invalid email | Email validation error |

| Enter alphabetic roll number | Roll number error |

| Enter short roll number | Roll number error |

| Enter blank student name | Required field error |

| Department not selected | Department error |

| Gender not selected | Gender error |

| Click Reset | Form and results cleared |

| Switch form mode | Selected form displayed |

| Submit uncontrolled form | DOM values retrieved |



\## Execution



Install dependencies:



&#x20;   npm install



Start the development server:



&#x20;   npm run dev



Open:



&#x20;   http://localhost:5173/



Or use the URL displayed in the terminal.



Check code quality:



&#x20;   npm run lint



Generate production build:



&#x20;   npm run build



\## Concepts Learned



\- Component composition

\- Reusable form components

\- Controlled components

\- Uncontrolled components

\- Form state management

\- FormData API

\- Input validation

\- Regular expressions

\- Form submission

\- Form reset

\- Conditional rendering

\- Passing props

\- Event handling



\## Limitations



The registration form currently operates on the

frontend without backend integration.



Submitted information is maintained temporarily

in React state and is not stored in MySQL.



Switching between form modes resets the previous

form because the component is unmounted.



Backend REST API integration will be implemented

in the React evaluation exercise.



\## Screenshots



Implementation and execution screenshots are

available in the screenshots folder.



\## Result



Composable components, controlled and uncontrolled

forms, input validation and student information

display were implemented in the Student Management

System.



\## Author



Shaik Abdul Kalam Azaad



Wipro TalentNext - Full Stack Development



