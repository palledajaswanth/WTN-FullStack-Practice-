

\# Day 17 - React Events, Refs and Lifecycle



\## Overview



This hands-on exercise demonstrates React event

handling, DOM manipulation using useRef, class

component lifecycle methods and functional component

lifecycle behavior using useEffect.



The existing Student Management System is extended

with interactive demonstrations of these concepts.



\## Objectives



\- Implement onClick, onChange and onSubmit events.

\- Focus an input field using useRef.

\- Read input values using useRef.

\- Access and modify DOM elements.

\- Understand class component lifecycle methods.

\- Implement lifecycle-related functionality using useEffect.

\- Demonstrate component mounting, updating and unmounting.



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



\### Exercise 1 - React Event Handling



The EventDemo component demonstrates:



\- onClick for clearing input and submitted data.

\- onChange for updating live student input.

\- onSubmit for submitting student information.

\- preventDefault() to prevent page reloading.

\- Empty input validation.



\### Exercise 2 - React Refs



The RefDemo component uses the useRef hook to:



\- Focus an input field.

\- Read input values directly.

\- Access a DOM element.

\- Toggle element highlighting.

\- Clear and focus an input field.



\### Exercise 3 - Class Component Lifecycle



The ClassLifecycle component demonstrates:



\- componentDidMount()

\- componentDidUpdate()

\- componentWillUnmount()



A counter is used to demonstrate state updates.

Lifecycle messages are displayed in the browser console.



\### Exercise 4 - Functional Component Lifecycle



The EffectLifecycle component demonstrates:



\- useEffect with an empty dependency array.

\- useEffect with state dependencies.

\- Effect cleanup functions.

\- State updates using useState.



The LifecycleDemo component provides controls to

mount and unmount both lifecycle components.



\## Component Architecture



App

├── Header

├── StudentList

│   └── StudentCard

│       └── StudentDetails

├── Counter

├── MarksCalculator

├── EventDemo

├── RefDemo

├── LifecycleDemo

│   ├── ClassLifecycle

│   └── EffectLifecycle

└── Footer



\## New Files



src/components/

├── EventDemo.jsx

├── EventDemo.css

├── RefDemo.jsx

├── RefDemo.css

├── ClassLifecycle.jsx

├── EffectLifecycle.jsx

├── LifecycleDemo.jsx

└── LifecycleDemo.css



\## React Events



| Event | Purpose |

|-------|---------|

| onClick | Handle button clicks |

| onChange | Handle input changes |

| onSubmit | Handle form submission |



\## Lifecycle Comparison



| Class Component | Functional Component |

|-----------------|----------------------|

| componentDidMount() | Effect with empty dependencies |

| componentDidUpdate() | Effect with relevant dependencies |

| componentWillUnmount() | Effect cleanup function |



An effect with dependencies also executes after

the initial mount. Therefore, it is not exactly

identical to componentDidUpdate().



\## Hooks Comparison



| Hook | Purpose |

|------|---------|

| useState | Manage component state |

| useRef | Maintain references and access DOM elements |

| useEffect | Perform side effects and cleanup |



\## Test Cases



| Operation | Expected Output |

|-----------|-----------------|

| Enter student name | Live input updates |

| Submit student name | Submitted name displayed |

| Submit empty input | Validation alert |

| Click Clear | Input and result cleared |

| Click Focus Input | Input receives focus |

| Click Read Value | Input value displayed |

| Highlight Element | DOM styling changes |

| Mount class component | Mounting log |

| Update class component | Updating log |

| Unmount class component | Unmounting log |

| Mount functional component | Effect setup log |

| Update functional component | Dependency effect log |

| Unmount functional component | Cleanup log |



\## Debugging



Issue:



Vite failed to resolve the LifecycleDemo.css import

because the CSS filename contained a spelling error.



Solution:



Corrected the CSS filename to LifecycleDemo.css

so that it matches the import statement.



\## Execution



Install dependencies:



&#x20;   npm install



Start the development server:



&#x20;   npm run dev



Open http://localhost:5173/ or the URL displayed

in the terminal.



Open browser Developer Tools to observe lifecycle logs.



Check code quality:



&#x20;   npm run lint



Generate production build:



&#x20;   npm run build



\## Concepts Learned



\- React event handling

\- Controlled and uncontrolled inputs

\- Event handler functions

\- Form submission

\- useRef hook

\- DOM element access

\- Class components

\- Component lifecycle methods

\- useEffect hook

\- Dependency arrays

\- Effect cleanup

\- Conditional rendering

\- React StrictMode

\- Frontend debugging



\## Note



React StrictMode may produce additional setup and

cleanup messages during development. This is expected

behavior.



The application uses local sample data and does not

perform backend registration in this exercise.



\## Screenshots



Implementation and execution screenshots are available

in the screenshots folder.



\## Result



React events, refs and lifecycle concepts were

implemented in the Student Management System using

class components and functional components.



\## Author



Shaik Abdul Kalam Azaad



Wipro TalentNext - Full Stack Development



