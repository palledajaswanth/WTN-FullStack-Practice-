\# Day 23 - TypeScript Fundamentals



\## Overview



This hands-on exercise demonstrates the fundamental concepts of TypeScript through a Student Management console application.



The exercise covers variables, data types, arrays, functions, conditions, loops, classes, objects, inheritance, interfaces and type safety.



This session establishes the foundation for developing the Angular Student Management application in the upcoming hands-on exercises.



\## Objectives



\- Install and configure TypeScript.

\- Understand TypeScript compilation.

\- Implement variables and data types.

\- Work with arrays and tuples.

\- Implement functions, conditions and loops.

\- Create classes with properties, constructors and methods.

\- Implement inheritance and method overriding.

\- Understand and implement interfaces.

\- Create and manipulate an array of Student objects.

\- Understand static type checking.



\## Technologies Used



\- TypeScript

\- JavaScript

\- Node.js

\- npm

\- Visual Studio Code

\- Git and GitHub



\## Project Structure



```text

Day-23-TypeScript-Fundamentals/

├── src/

│   ├── basics.ts

│   ├── student.ts

│   ├── class-demo.ts

│   ├── inheritance.ts

│   ├── interfaces.ts

│   └── student-management.ts

├── screenshots/

├── .gitignore

├── package.json

├── package-lock.json

├── tsconfig.json

└── README.md

```



\## Application Architecture



```mermaid

flowchart TD

&#x20;   A\[TypeScript Source Files]

&#x20;   B\[TypeScript Compiler]

&#x20;   C\[Type Checking]

&#x20;   D\[JavaScript Files]

&#x20;   E\[Node.js Runtime]

&#x20;   F\[Console Output]



&#x20;   A --> B

&#x20;   B --> C

&#x20;   C --> D

&#x20;   D --> E

&#x20;   E --> F

```



\## Exercises Implemented



\### Exercise 1 - TypeScript Installation



\- Initialized a Node.js project.

\- Installed TypeScript as a development dependency.

\- Configured the TypeScript compiler using tsconfig.json.

\- Enabled strict type checking.

\- Configured source and output directories.



\### Exercise 2 - TypeScript Basics



Implemented:



\- Number, string and boolean data types.

\- Variables and constants.

\- Arrays and tuples.

\- Functions with typed parameters and return values.

\- Conditional statements.

\- For loops, for-of loops and while loops.

\- Student marks calculation.

\- Grade and result calculation.



\### Exercise 3 - Classes and Objects



Created a reusable Student class containing:



\- studentId

\- studentName

\- department

\- email

\- marks



Implemented a constructor and the following methods:



\- getResult()

\- getGrade()

\- displayDetails()



Created multiple Student objects and displayed their details.



\### Exercise 4 - Inheritance



Created a ScholarshipStudent class by extending the Student class.



Implemented:



\- Parent and child classes.

\- Constructor inheritance using super().

\- Additional scholarship properties.

\- Scholarship eligibility checking.

\- Method overriding.

\- Parent method invocation.



\### Exercise 5 - Interfaces



Created StudentInfo and StudentOperations interfaces.



Implemented:



\- Required properties.

\- Optional properties.

\- Method declarations.

\- Interface implementation using the implements keyword.

\- Typed object creation.



\### Exercise 6 - Student Management



Created an array of Student objects and implemented:



\- Display all students.

\- Add a new student.

\- Prevent duplicate student IDs.

\- Search students by ID.

\- Filter students by department.

\- Update student marks.

\- Delete student records.

\- Calculate student statistics.



\## TypeScript Array Methods



| Method | Purpose |

|---|---|

| push() | Add a student |

| find() | Search for a student |

| filter() | Filter student records |

| some() | Check duplicate IDs |

| findIndex() | Find a student index |

| splice() | Delete a student |

| map() | Transform student records |

| reduce() | Calculate total marks |



\## TypeScript Compiler Configuration



| Configuration | Description |

|---|---|

| target | ES2022 |

| module | CommonJS |

| rootDir | src |

| outDir | dist |

| strict | Enabled |

| noEmitOnError | Enabled |



\## Execution Procedure



Install dependencies:



```bash

npm install

```



Verify TypeScript installation:



```bash

npx tsc --version

```



Compile TypeScript source files:



```bash

npm run build

```



Execute TypeScript basics:



```bash

npm run basics

```



Execute classes and objects:



```bash

npm run class

```



Execute inheritance:



```bash

npm run inheritance

```



Execute interfaces:



```bash

npm run interfaces

```



Execute Student Management:



```bash

npm run students

```



Verify static type checking:



```bash

npm run check

```



\## Type Safety Demonstration



TypeScript detects incompatible data types during compilation.



Example of an invalid assignment:



```typescript

let marks: number = "Ninety";

```



Expected compiler error:



```text

TS2322: Type 'string' is not assignable to type 'number'.

```



Correct implementation:



```typescript

let marks: number = 90;

```



The intentional type error is removed from the final source code.



\## Testing Scenarios



| Test Case | Expected Result |

|---|---|

| TypeScript compilation | JavaScript files generated |

| Create Student object | Student details displayed |

| Calculate total marks | Correct total displayed |

| Calculate average marks | Correct average displayed |

| Inheritance | Parent properties and methods inherited |

| Scholarship eligibility | Eligibility determined |

| Interface implementation | Required structure followed |

| Add student | New record added |

| Duplicate student ID | Addition rejected |

| Search valid student ID | Student details displayed |

| Search invalid student ID | Student not found |

| Filter by department | Matching students displayed |

| Update valid marks | Student marks updated |

| Update invalid marks | Validation error displayed |

| Delete student | Student removed |

| Invalid data type | Compilation error detected |



\## Expected Final Student Statistics



| Metric | Value |

|---|---|

| Total Students | 5 |

| Average Marks | 93.80 |

| Passed Students | 5 |

| Failed Students | 0 |



\## Concepts Covered



\- TypeScript Fundamentals

\- Static Typing

\- Type Inference

\- Variables and Constants

\- Arrays and Tuples

\- Functions

\- Conditional Statements

\- Loops

\- Classes and Objects

\- Constructors

\- Inheritance

\- Method Overriding

\- Interfaces

\- Optional Properties

\- ES Modules

\- Array Manipulation

\- TypeScript Compilation

\- npm Scripts



\## Limitations



The Student Management application uses an in-memory array. Student records are not persisted in a database.



Grade thresholds, passing marks and scholarship eligibility criteria are illustrative rules used for learning purposes.



This exercise is a standalone console application and does not require Angular, Spring Boot or MySQL.



\## Screenshots



The execution screenshots are available in the screenshots directory.



\## Result



TypeScript fundamentals were successfully implemented through a Student Management console application, demonstrating typed variables, functions, classes, inheritance, interfaces, array manipulation and static type checking.



\## Author



Shaik Abdul Kalam Azaad



Wipro TalentNext - Full Stack Development

