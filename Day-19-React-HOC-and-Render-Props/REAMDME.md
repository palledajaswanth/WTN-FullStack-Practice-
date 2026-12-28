

\# Day 19 - Higher Order Components and Render Props



\## Overview



This hands-on exercise extends the existing Student

Management System by implementing Higher Order

Components and the Render Props pattern in React.



The application demonstrates component reusability,

shared functionality, lifecycle logging and reusable

state management.



\## Objectives



\- Understand Higher Order Components.

\- Create a reusable withLogger HOC.

\- Enhance StudentList and CourseList components.

\- Demonstrate component mounting and unmounting.

\- Implement the Render Props pattern.

\- Separate reusable logic from UI presentation.

\- Compare normal components, HOC and Render Props.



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

\- Browser Developer Tools



\## Exercises Implemented



\### Exercise 1 - Higher Order Component



A reusable Higher Order Component named withLogger

is implemented.



It accepts an existing React component and returns

an enhanced component with logging functionality.



Features:



\- Component mounting logs.

\- Wrapper rendering logs.

\- Component unmounting logs.

\- Props forwarding.

\- Component identification using displayName.

\- Lifecycle logging using useEffect.



\### Exercise 2 - Wrapping StudentList and CourseList



The existing StudentList component and newly created

CourseList component are enhanced using withLogger.



&#x20;   const LoggedStudentList = withLogger(StudentList);

&#x20;   const LoggedCourseList = withLogger(CourseList);



The HOCDemo component provides controls to show

and hide both enhanced components.



The CourseList displays five sample course records

containing:



\- Course ID

\- Course Name

\- Department

\- Credits



\### Exercise 3 - Render Props



The CounterProvider component contains reusable

counter logic using the useState hook.



It provides the following values and functions

through a render prop:



\- count

\- increase()

\- decrease()

\- reset()



The RenderPropsDemo component demonstrates two

different user interfaces using CounterProvider.



\#### Counter Application



\- Increase counter value.

\- Decrease counter value.

\- Reset counter value.



\#### Even or Odd Checker



\- Display the current number.

\- Identify even and odd numbers.

\- Increment the number.

\- Reset the number.



Both CounterProvider instances reuse the same logic

while maintaining independent state.



\### Exercise 4 - Component Pattern Comparison



| Feature | Normal Component | HOC | Render Props |

|---------|------------------|-----|--------------|

| Input | Props | Component | Function prop |

| Output | JSX | Enhanced component | Rendered UI |

| Purpose | Display UI | Enhance behavior | Reuse logic |

| Example | StudentCard | withLogger | CounterProvider |

| UI Control | Component | Wrapped component | Render function |



\## Component Architecture



App

├── Header

├── StudentRegistrationForm

├── HOCDemo

│   ├── LoggedStudentList

│   │   └── StudentList

│   └── LoggedCourseList

│       └── CourseList

├── RenderPropsDemo

│   ├── CounterProvider

│   │   └── Counter Application

│   └── CounterProvider

│       └── Even or Odd Checker

├── Counter

├── MarksCalculator

├── EventDemo

├── RefDemo

├── LifecycleDemo

└── Footer



\## New Files



src/components/

├── withLogger.jsx

├── CourseList.jsx

├── CourseList.css

├── HOCDemo.jsx

├── HOCDemo.css

├── CounterProvider.jsx

├── RenderPropsDemo.jsx

└── RenderPropsDemo.css



\## Higher Order Component Workflow



Original Component

&#x20;       |

&#x20;       v

&#x20;   withLogger

&#x20;       |

&#x20;       v

Enhanced Component

&#x20;       |

&#x20;       v

UI with Lifecycle Logging



\## Render Props Workflow



CounterProvider

&#x20;       |

&#x20;       v

Reusable State and Functions

&#x20;       |

&#x20;       v

Render Function

&#x20;       |

&#x20;       v

Customized User Interface



\## React Concepts Used



| Concept | Purpose |

|---------|---------|

| Higher Order Component | Enhance existing components |

| Render Props | Share reusable stateful logic |

| useState | Manage component state |

| useEffect | Perform lifecycle logging |

| Props | Pass values and functions |

| Spread Operator | Forward component props |

| Conditional Rendering | Show and hide components |

| Component Composition | Combine reusable components |



\## Test Cases



| Operation | Expected Result |

|-----------|-----------------|

| Load application | Student and course records displayed |

| Mount StudentList | Mounting log displayed |

| Mount CourseList | Mounting log displayed |

| Hide Students | StudentList unmounted |

| Show Students | StudentList mounted |

| Hide Courses | CourseList unmounted |

| Show Courses | CourseList mounted |

| Increase counter | Counter increases by one |

| Decrease counter | Counter decreases by one |

| Reset counter | Counter becomes zero |

| Number is 2 | Even Number displayed |

| Number is 3 | Odd Number displayed |

| Update first counter | Second counter remains unchanged |



\## Execution



Install dependencies:



&#x20;   npm install



Start the development server:



&#x20;   npm run dev



Open:



&#x20;   http://localhost:5173/



Or use the URL displayed in the terminal.



Open browser Developer Tools to observe HOC logs.



Check code quality:



&#x20;   npm run lint



Generate production build:



&#x20;   npm run build



\## Concepts Learned



\- Higher Order Components

\- Render Props pattern

\- Component enhancement

\- Reusable stateful logic

\- Separation of logic and presentation

\- Props forwarding

\- Component lifecycle logging

\- Independent component state

\- Conditional rendering

\- Component composition

\- Functional programming concepts in React



\## Notes and Limitations



React StrictMode may produce additional mounting

and cleanup logs during development.



The withLogger HOC observes the wrapper lifecycle

and committed renders. It does not automatically

observe every internal state update of the wrapped

component.



Both CounterProvider instances maintain independent

state while reusing the same implementation.



Student and course records are static sample data.

Backend REST API integration is not performed in

this exercise.



\## Screenshots



Implementation and execution screenshots are

available in the screenshots folder.



\## Result



Higher Order Components and Render Props were

implemented in the Student Management System,

demonstrating reusable component behavior,

lifecycle logging and shared stateful logic.



\## Author



Shaik Abdul Kalam Azaad



Wipro TalentNext - Full Stack Development



