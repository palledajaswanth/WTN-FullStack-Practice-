\# Day 25 - Angular Components and Data Binding



\## Overview



This hands-on exercise demonstrates Angular components and data binding through a dynamic Student Profile page.



The existing Angular Student Management application developed on Day 24 was enhanced using interpolation, property binding, event binding and two-way data binding.



The application allows users to edit student information, calculate grades dynamically, manage registration status and reset student details.



\## Objectives



\- Understand Angular component properties and methods.

\- Implement interpolation.

\- Implement property binding.

\- Implement event binding.

\- Implement two-way binding using ngModel.

\- Understand Angular FormsModule.

\- Create a dynamic Student Profile page.

\- Implement interactive profile editing and validation.



\## Technologies Used



\- Angular

\- Angular CLI

\- TypeScript

\- HTML5

\- CSS3

\- Angular FormsModule

\- Node.js

\- npm

\- Visual Studio Code

\- Git and GitHub



\## Exercises Implemented



\### Exercise 1 - Student Component



Enhanced the existing standalone Student component with the following properties:



\- studentId

\- studentName

\- department

\- email

\- marks

\- isRegistered

\- isEditing

\- message



Implemented component methods for profile editing, grade calculation, result calculation, registration management and resetting student information.



\### Exercise 2 - Interpolation



Interpolation displays component properties and method results dynamically inside HTML templates.



```html

<h3>{{ studentName }}</h3>



<p>Marks: {{ marks }}</p>



<p>Grade: {{ getGrade() }}</p>



<p>Result: {{ getResult() }}</p>

```



\### Exercise 3 - Property Binding



Property binding dynamically controls HTML element properties using component data.



```html

<input \[value]="studentId" readonly>



<button \[disabled]="isEditing">

&#x20;   Edit Profile

</button>



<input \[disabled]="!isEditing">

```



Style binding is also implemented to display registration status and academic results using appropriate colors.



\### Exercise 4 - Event Binding



Event binding executes component methods in response to user interactions.



```html

<button (click)="increaseMarks()">+1 Mark</button>



<button (click)="decreaseMarks()">-1 Mark</button>



<button (click)="saveProfile()">Save Profile</button>



<button (click)="resetProfile()">Reset</button>

```



\### Exercise 5 - Two-Way Data Binding



Two-way data binding synchronizes component properties and HTML input values.



```typescript

import { FormsModule } from '@angular/forms';

```



FormsModule is included in the standalone component imports.



```html

<input type="text" \[(ngModel)]="studentName">



<input type="email" \[(ngModel)]="email">



<input type="number" \[(ngModel)]="marks">

```



Changes made in the input fields are immediately reflected in the Student Profile.



\### Exercise 6 - Dynamic Student Profile



Implemented an interactive Student Profile containing:



\- Student information display.

\- Dynamic student avatar.

\- Profile editing.

\- Department selection.

\- Email editing.

\- Marks editing.

\- Automatic grade calculation.

\- Automatic pass/fail calculation.

\- Registration activation and deactivation.

\- Input validation.

\- Profile reset functionality.



\## Angular Data Binding Types



| Binding Type | Syntax | Direction |

|---|---|---|

| Interpolation | {{ value }} | Component to Template |

| Property Binding | \[property]="value" | Component to Template |

| Event Binding | (event)="method()" | Template to Component |

| Two-Way Binding | \[(ngModel)]="value" | Both Directions |



\## Application Architecture



```mermaid

flowchart TD

&#x20;   A\[Root App Component]

&#x20;   A --> B\[Header Component]

&#x20;   A --> C\[Home Component]

&#x20;   A --> D\[Student Component]

&#x20;   A --> E\[Footer Component]

&#x20;   D --> F\[TypeScript Properties and Methods]

&#x20;   D --> G\[HTML Template]

&#x20;   F -->|Interpolation and Property Binding| G

&#x20;   G -->|Event Binding| F

&#x20;   F <-->|Two-Way Binding| G

```



\## Component Methods



| Method | Description |

|---|---|

| getGrade() | Calculates student grade |

| getResult() | Determines pass or fail |

| enableEditing() | Enables profile editing |

| increaseMarks() | Increases student marks |

| decreaseMarks() | Decreases student marks |

| toggleRegistration() | Changes registration status |

| saveProfile() | Validates and confirms profile changes |

| resetProfile() | Restores default student information |



\## Grade Calculation



| Marks Range | Grade | Result |

|---|---|---|

| 90-100 | A+ | PASS |

| 80 to below 90 | A | PASS |

| 70 to below 80 | B | PASS |

| 60 to below 70 | C | PASS |

| 40 to below 60 | D | PASS |

| 0 to below 40 | F | FAIL |

| Outside 0-100 | Invalid | INVALID |



\## Validation Implemented



\- Student name must not be empty.

\- Department selection is mandatory.

\- Email address must have a valid format.

\- Marks must be between 0 and 100.

\- Marks must not be empty.

\- Student ID is read-only.

\- Editing controls are enabled only during editing.



\## Project Structure



```text

Day-25-Angular-Components-and-Data-Binding/

├── src/

│   ├── app/

│   │   ├── components/

│   │   │   ├── header/

│   │   │   ├── footer/

│   │   │   ├── home/

│   │   │   └── student/

│   │   │       ├── student.ts

│   │   │       ├── student.html

│   │   │       ├── student.css

│   │   │       └── student.spec.ts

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



\## Files Modified



| File | Description |

|---|---|

| student.ts | Component properties, methods and FormsModule |

| student.html | Dynamic template and data binding |

| student.css | Responsive Student Profile styling |



All previously developed components are retained.



\## Execution Procedure



Install dependencies:



```bash

npm install

```



Start the Angular development server:



```bash

npx ng serve -o

```



Open the application:



http://localhost:4200



\## Production Build



```bash

npx ng build

```



The compiled application is generated inside the dist directory.



\## Testing Scenarios



| Test Case | Expected Result |

|---|---|

| Open application | Default student details displayed |

| Click Edit Profile | Input fields enabled |

| Change student name | Profile updated immediately |

| Change department | Department updated dynamically |

| Change email | Email updated dynamically |

| Enter marks 95 | Grade A+ and PASS |

| Enter marks 85 | Grade A and PASS |

| Enter marks 35 | Grade F and FAIL |

| Increase marks | Marks increased |

| Decrease marks | Marks decreased |

| Enter marks 100 | Increase button disabled |

| Enter marks 0 | Decrease button disabled |

| Enter marks 150 | Invalid marks displayed |

| Clear marks field | Invalid result displayed |

| Save invalid information | Validation message displayed |

| Save valid information | Profile update confirmed |

| Deactivate registration | Registration becomes inactive |

| Activate registration | Registration becomes active |

| Reset profile | Default information restored |

| Production build | Application bundle generated |



\## Concepts Covered



\- Angular Components

\- Standalone Components

\- Component Properties

\- Component Methods

\- Interpolation

\- Property Binding

\- Event Binding

\- Two-Way Data Binding

\- ngModel

\- FormsModule

\- Style Binding

\- Dynamic HTML Templates

\- Input Validation

\- Responsive CSS

\- User Interaction



\## Limitations



Student information is maintained in component properties and is not persisted in a database.



Profile changes are lost when the browser is refreshed.



The Save Profile operation validates local component data and does not communicate with Spring Boot REST APIs.



Grade thresholds and passing marks are illustrative academic rules.



Backend integration and advanced form handling will be implemented in subsequent exercises.



\## Screenshots



Application execution screenshots are available in the screenshots directory.



\## Result



Angular components and all four data binding techniques were successfully implemented through an interactive Student Profile page with dynamic information display, profile editing, grade calculation, validation and registration management.



\## Author



Shaik Abdul Kalam Azaad



Wipro TalentNext - Full Stack Development

