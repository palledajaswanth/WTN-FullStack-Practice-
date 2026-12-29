\# Day 28 - Angular Lifecycle Methods



\## Overview



This hands-on exercise demonstrates Angular component lifecycle methods through a Student Management System.



The existing Angular application was enhanced with LifecycleDemo and LifecycleChild components to demonstrate component initialization, input property changes, change detection, content projection, view initialization, component destruction and resource cleanup.



All eight Angular lifecycle hooks were implemented and their execution was demonstrated using browser console logs.



\## Objectives



\- Understand Angular component lifecycle methods.

\- Implement all eight Angular lifecycle hooks.

\- Load student records using ngOnInit().

\- Track input property changes using ngOnChanges().

\- Understand Angular change detection.

\- Demonstrate content projection.

\- Understand content and view lifecycle methods.

\- Implement resource cleanup using ngOnDestroy().

\- Observe lifecycle execution using console.log().

\- Understand dynamic component creation and destruction.



\## Technologies Used



\- Angular

\- Angular CLI

\- TypeScript

\- HTML5

\- CSS3

\- Angular Signals

\- Node.js

\- npm

\- Visual Studio Code

\- Browser Developer Tools

\- Git and GitHub



\## Exercises Implemented



\### Exercise 1 - Angular Lifecycle Methods



Implemented all eight Angular lifecycle hooks.



| Lifecycle Hook | Purpose | Execution |

|---|---|---|

| ngOnChanges() | Tracks input property changes | Whenever bound inputs change |

| ngOnInit() | Initializes component data and resources | Once |

| ngDoCheck() | Performs custom change detection checks | During component checks |

| ngAfterContentInit() | Initializes projected content | Once |

| ngAfterContentChecked() | Checks projected content | During content checks |

| ngAfterViewInit() | Initializes the component view | Once |

| ngAfterViewChecked() | Checks the component view | During view checks |

| ngOnDestroy() | Performs resource cleanup | Before destruction |



The constructor is used for class initialization and is not one of Angular's eight lifecycle hooks.



\### Exercise 2 - Load Student Records Using ngOnInit()



Implemented ngOnInit() in the LifecycleDemo component to initialize student records.



```typescript

ngOnInit(): void {



&#x20;   console.log('\[Parent] ngOnInit: Loading student records');



&#x20;   this.loadStudents();



}

```



The loadStudents() method initializes seven student records, resets the current student index and displays a successful loading message.



The records are displayed dynamically using Angular modern control flow.



```html

@for (student of students; track student.studentId) {



&#x20;   <tr>

&#x20;       <td>{{ student.studentId }}</td>

&#x20;       <td>{{ student.studentName }}</td>

&#x20;       <td>{{ student.department }}</td>

&#x20;       <td>{{ student.email }}</td>

&#x20;       <td>{{ student.marks }}</td>

&#x20;   </tr>



}

```



\### Exercise 3 - Track Input Changes Using ngOnChanges()



The LifecycleChild component receives student information using the Input decorator.



```typescript

@Input({ required: true })

student!: StudentInfo;

```



Implemented ngOnChanges() using SimpleChanges.



```typescript

ngOnChanges(changes: SimpleChanges): void {



&#x20;   console.log('\[Child] ngOnChanges: Input changed');



&#x20;   if (changes\['student']) {



&#x20;       console.log(

&#x20;           'Previous Student:',

&#x20;           changes\['student'].previousValue

&#x20;       );



&#x20;       console.log(

&#x20;           'Current Student:',

&#x20;           changes\['student'].currentValue

&#x20;       );



&#x20;       console.log(

&#x20;           'First Change:',

&#x20;           changes\['student'].firstChange

&#x20;       );



&#x20;   }



}

```



The application provides Previous Student and Next Student buttons to demonstrate dynamic input changes.



The console displays previous values, current values and whether the input is being initialized for the first time.



\### Exercise 4 - Resource Cleanup Using ngOnDestroy()



Implemented a component lifetime timer using setInterval() and Angular signals.



```typescript

elapsedSeconds = signal(0);



private timer?: ReturnType<typeof setInterval>;

```



The timer is initialized inside ngOnInit().



```typescript

ngOnInit(): void {



&#x20;   console.log('\[Child] ngOnInit: Component initialized');



&#x20;   this.timer = setInterval(() => {



&#x20;       this.elapsedSeconds.update(value => value + 1);



&#x20;   }, 1000);



&#x20;   console.log('\[Child] Timer started');



}

```



The interval is cleared when the component is destroyed.



```typescript

ngOnDestroy(): void {



&#x20;   if (this.timer !== undefined) {



&#x20;       clearInterval(this.timer);



&#x20;   }



&#x20;   console.log('\[Child] ngOnDestroy: Component destroyed');



&#x20;   console.log('\[Child] Timer stopped and resources released');



}

```



This demonstrates proper resource management and prevents unnecessary background timer execution after component destruction.



\### Exercise 5 - Observe Lifecycle Execution Using Console Logs



Implemented console logging in all eight lifecycle methods.



```typescript

ngDoCheck(): void {

&#x20;   console.log('\[Child] ngDoCheck: Change detection');

}



ngAfterContentInit(): void {

&#x20;   console.log('\[Child] ngAfterContentInit: Content initialized');

}



ngAfterContentChecked(): void {

&#x20;   console.log('\[Child] ngAfterContentChecked: Content checked');

}



ngAfterViewInit(): void {

&#x20;   console.log('\[Child] ngAfterViewInit: View initialized');

}



ngAfterViewChecked(): void {

&#x20;   console.log('\[Child] ngAfterViewChecked: View checked');

}

```



Lifecycle execution can be observed through the browser developer console.



\## Angular Lifecycle Sequence



```mermaid

flowchart TD

&#x20;   A\[Constructor] --> B\[ngOnChanges]

&#x20;   B --> C\[ngOnInit]

&#x20;   C --> D\[ngDoCheck]

&#x20;   D --> E\[ngAfterContentInit]

&#x20;   E --> F\[ngAfterContentChecked]

&#x20;   F --> G\[ngAfterViewInit]

&#x20;   G --> H\[ngAfterViewChecked]

&#x20;   H --> I{Component Active?}

&#x20;   I -->|Yes| J\[Subsequent Change Detection]

&#x20;   J --> K\[ngOnChanges if Input Changes]

&#x20;   K --> L\[ngDoCheck]

&#x20;   L --> M\[ngAfterContentChecked]

&#x20;   M --> N\[ngAfterViewChecked]

&#x20;   N --> I

&#x20;   I -->|No| O\[ngOnDestroy]

&#x20;   O --> P\[Resource Cleanup]

```



\## Student Data Model



Reused the shared StudentInfo interface created during Day 27.



```typescript

export interface StudentInfo {

&#x20;   studentId: number;

&#x20;   studentName: string;

&#x20;   department: string;

&#x20;   email: string;

&#x20;   marks: number;

}

```



\## Student Records



| Student ID | Name | Department | Marks |

|---|---|---|---:|

| 101 | Rahul | CSE | 95 |

| 102 | Priya | ECE | 89 |

| 103 | Arjun | CSE | 92 |

| 104 | Sneha | IT | 87 |

| 105 | Karthik | CSE | 96 |

| 106 | Azaad | CSE | 98 |

| 107 | Varun | EEE | 35 |



\## Input Object Reference Changes



Implemented immutable student updates using the TypeScript spread operator.



```typescript

increaseMarks(): void {



&#x20;   const student = this.currentStudent;



&#x20;   this.students\[this.currentIndex] = {

&#x20;       ...student,

&#x20;       marks: Math.min(100, student.marks + 1)

&#x20;   };



&#x20;   this.message =

&#x20;       'Student marks updated: ' + this.currentStudent.marks;



&#x20;   console.log('\[Parent]', this.message);



}

```



Creating a new student object changes its reference, allowing Angular to detect the updated input and invoke ngOnChanges().



Directly modifying a property of the existing object does not change its reference and does not necessarily trigger ngOnChanges().



\## Dynamic Component Creation and Destruction



Implemented conditional rendering using modern Angular control flow.



```html

@if (showChild) {



&#x20;   <app-lifecycle-child

&#x20;       \[student]="currentStudent">



&#x20;       <p>

&#x20;           This content is supplied by the Parent component.

&#x20;       </p>



&#x20;   </app-lifecycle-child>



} @else {



&#x20;   <div>

&#x20;       <h3>Child Component Destroyed</h3>

&#x20;   </div>



}

```



The Parent component controls the existence of the Child component.



```typescript

toggleChild(): void {



&#x20;   this.showChild = !this.showChild;



&#x20;   this.message = this.showChild

&#x20;       ? 'Child component created'

&#x20;       : 'Child component destroyed';



&#x20;   console.log('\[Parent]', this.message);



}

```



Destroying the child invokes ngOnDestroy().



Recreating the child creates a new component instance and executes its initialization hooks again.



\## Content Projection



Implemented content projection using ng-content.



The Parent component supplies content inside the child component selector.



```html

<app-lifecycle-child \[student]="currentStudent">



&#x20;   <p>

&#x20;       This content is supplied by the Parent component.

&#x20;   </p>



</app-lifecycle-child>

```



The Child component renders the supplied content using:



```html

<ng-content></ng-content>

```



Content projection demonstrates the difference between projected content and the component's own view.



\## Angular Signals



Used Angular signals to maintain the elapsed component lifetime.



```typescript

elapsedSeconds = signal(0);

```



The signal is updated every second.



```typescript

this.elapsedSeconds.update(value => value + 1);

```



The template reads the signal value.



```html

{{ elapsedSeconds() }} seconds

```



Signals provide reactive state updates and support modern Angular change detection, including zoneless applications.



\## Application Features



\- Lifecycle demonstration dashboard.

\- Seven student records initialized using ngOnInit().

\- Previous and Next Student navigation.

\- Input change tracking using SimpleChanges.

\- Dynamic student marks updates.

\- Component lifetime timer.

\- Dynamic component creation and destruction.

\- Automatic interval cleanup.

\- Content projection.

\- Lifecycle hook reference cards.

\- Browser console lifecycle logging.

\- Student records table.

\- Responsive user interface.

\- Previous exercise functionality retained.



\## Application Architecture



```mermaid

flowchart TD

&#x20;   A\[Root App Component]

&#x20;   A --> B\[Header Component]

&#x20;   A --> C\[Home Component]

&#x20;   A --> D\[Student Profile]

&#x20;   A --> E\[Student List]

&#x20;   A --> F\[Directives Demo]

&#x20;   A --> G\[Parent and Student Cards]

&#x20;   A --> H\[LifecycleDemo Component]

&#x20;   A --> I\[Footer Component]



&#x20;   H --> J\[Student Records]

&#x20;   H --> K\[Lifecycle Controls]

&#x20;   H -->|Input Student Data| L\[LifecycleChild Component]



&#x20;   L --> M\[Eight Lifecycle Hooks]

&#x20;   L --> N\[Signal Based Timer]

&#x20;   L --> O\[Projected Content]

&#x20;   M --> P\[Browser Console]

&#x20;   M --> Q\[Resource Cleanup]

```



\## Components and Responsibilities



| Component | Responsibility |

|---|---|

| App | Integrates all application components |

| Header | Displays application header |

| Home | Displays application introduction |

| Student | Demonstrates data binding |

| StudentList | Demonstrates directives and pipes |

| DirectivesDemo | Compares traditional and modern directives |

| Parent | Demonstrates component communication |

| Child | Receives and emits student information |

| StudentCard | Displays reusable student cards |

| LifecycleDemo | Loads records and controls lifecycle demonstrations |

| LifecycleChild | Implements lifecycle hooks, timer and cleanup |

| Footer | Displays application footer |



\## Project Structure



```text

Day-28-Angular-Lifecycle-Methods/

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

│   │   │   │   ├── lifecycle-demo.ts

│   │   │   │   ├── lifecycle-demo.html

│   │   │   │   └── lifecycle-demo.css

│   │   │   └── lifecycle-child/

│   │   │       ├── lifecycle-child.ts

│   │   │       ├── lifecycle-child.html

│   │   │       └── lifecycle-child.css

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

| lifecycle-demo.ts | Student initialization and lifecycle controls |

| lifecycle-demo.html | Lifecycle dashboard and student records |

| lifecycle-demo.css | Dashboard and responsive styling |

| lifecycle-child.ts | Eight lifecycle hooks and timer cleanup |

| lifecycle-child.html | Student details, timer and projected content |

| lifecycle-child.css | Lifecycle child component styling |

| app.ts | LifecycleDemo component integration |

| app.html | Root application composition |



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



Scroll down to the Angular Lifecycle Methods section.



\### Step 4 - Observe Lifecycle Execution



Open browser developer tools using F12 and select the Console tab.



Refresh the application and perform student navigation, marks updates, component destruction and recreation.



\## Expected Initial Console Output



```text

\[Parent] ngOnInit: Loading student records

\[Parent] Student records loaded: Array(7)



\[Child] constructor: Component created

\[Child] ngOnChanges: Input changed



Previous Student: undefined

Current Student: {studentId: 101, ...}

First Change: true



\[Child] ngOnInit: Component initialized

\[Child] Timer started

\[Child] ngDoCheck: Change detection

\[Child] ngAfterContentInit: Content initialized

\[Child] ngAfterContentChecked: Content checked

\[Child] ngAfterViewInit: View initialized

\[Child] ngAfterViewChecked: View checked

```



Additional check-related logs may appear during subsequent change detection cycles.



\## Expected Input Change Output



```text

\[Parent] Input changed to: Priya



\[Child] ngOnChanges: Input changed



Previous Student: {studentId: 101, studentName: 'Rahul', ...}



Current Student: {studentId: 102, studentName: 'Priya', ...}



First Change: false

```



\## Expected Component Destruction Output



```text

\[Parent] Child component destroyed



\[Child] ngOnDestroy: Component destroyed



\[Child] Timer stopped and resources released

```



\## Production Build



```bash

npx ng build

```



The production application bundle is generated inside the dist directory.



\## Testing Scenarios



| Test Case | Expected Result |

|---|---|

| Open application | Seven student records loaded |

| Initialize child component | Initialization hooks executed |

| Observe timer | Elapsed seconds increase |

| Click Next Student | Child input updated |

| Click Previous Student | Previous student displayed |

| Change student | ngOnChanges() executed |

| Increase marks | New student object created |

| Marks reach 100 | Increase Marks button disabled |

| Observe projected content | Parent content displayed inside Child |

| Observe browser console | Lifecycle method logs displayed |

| Destroy child component | ngOnDestroy() executed |

| Destroy component | Interval timer cleared |

| Recreate child component | Initialization hooks executed again |

| Observe recreated timer | Timer restarts from zero |

| Reload records | Original student data restored |

| View lifecycle reference | All eight lifecycle hooks displayed |

| Resize browser | Responsive layout displayed |

| Production build | Application bundle generated |



\## Concepts Covered



\- Angular Component Lifecycle

\- Lifecycle Interfaces

\- OnChanges

\- OnInit

\- DoCheck

\- AfterContentInit

\- AfterContentChecked

\- AfterViewInit

\- AfterViewChecked

\- OnDestroy

\- SimpleChanges

\- Angular Signals

\- Change Detection

\- Content Projection

\- Input Properties

\- Object Reference Changes

\- Immutable Object Updates

\- Conditional Rendering

\- Dynamic Component Creation

\- Resource Cleanup

\- Interval Timer Management

\- Browser Console Debugging



\## Development Practices



\- Used standalone Angular components.

\- Maintained a consistent components directory.

\- Reused the existing StudentInfo interface.

\- Maintained separate TypeScript, HTML and CSS files.

\- Used typed lifecycle interfaces.

\- Used immutable updates to demonstrate input changes.

\- Implemented interval cleanup to prevent resource leaks.

\- Preserved functionality from previous exercises.

\- Used responsive layouts with normal CSS.



\## Limitations



\- Student records are maintained locally in TypeScript arrays.

\- Student data is not yet managed through a shared Angular service.

\- Changes are not persisted after refreshing the application.

\- Repeated lifecycle console logging is intended for educational purposes.

\- Reloading student records calls loadStudents() directly and does not rerun ngOnInit().

\- The timer demonstrates approximate elapsed seconds rather than precise time measurement.

\- Backend REST API integration will be introduced in subsequent exercises.



\## Screenshots



Application execution screenshots are available in the screenshots directory.



The screenshots demonstrate lifecycle initialization, student record loading, input property changes, content projection, component lifetime tracking, component destruction, resource cleanup and production build verification.



\## Result



All eight Angular lifecycle hooks were implemented through a Student Management System.



The application demonstrates student data initialization using ngOnInit(), input change tracking using ngOnChanges(), content and view lifecycle methods, dynamic component creation and destruction, and interval timer cleanup using ngOnDestroy().



Lifecycle execution is demonstrated using browser console logs.



\## Author



Shaik Abdul Kalam Azaad



Wipro TalentNext - Full Stack Development

