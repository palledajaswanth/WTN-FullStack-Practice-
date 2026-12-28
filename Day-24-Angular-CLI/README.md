\# Day 24 - Angular Overview and Angular CLI



\## Overview



This hands-on exercise demonstrates the fundamentals of Angular application development using Angular CLI.



A Student Management System was created using standalone Angular components, TypeScript, HTML and CSS.



This application serves as the foundation for the upcoming Angular hands-on exercises.



\## Objectives



\- Install and configure Angular CLI.

\- Create an Angular application.

\- Understand Angular project structure.

\- Understand component-based architecture.

\- Generate reusable Angular components.

\- Integrate multiple components into the root component.

\- Apply component-level and global CSS.

\- Execute and build an Angular application.



\## Technologies Used



\- Angular

\- Angular CLI

\- TypeScript

\- HTML5

\- CSS3

\- Node.js

\- npm

\- Visual Studio Code

\- Git and GitHub



\## Exercises Implemented



\### Exercise 1 - Angular CLI Installation



Installed Angular CLI globally using npm.



```bash

npm install -g @angular/cli

```



Verified Angular installation using:



```bash

ng version

```



\### Exercise 2 - Angular Application Creation



Created the Student Management application using Angular CLI.



```bash

ng new student-angular-app --routing --style=css --standalone --skip-git

```



The application uses standalone components, CSS styling and client-side rendering.



\### Exercise 3 - Angular Project Structure



| File or Folder | Description |

|---|---|

| src | Application source code |

| src/app | Application components and logic |

| public | Static assets |

| angular.json | Angular workspace configuration |

| package.json | Dependencies and scripts |

| main.ts | Application entry point |

| app.ts | Root component |

| app.html | Root component template |

| app.css | Root component styling |

| app.config.ts | Application configuration |

| app.routes.ts | Routing configuration |

| styles.css | Global styling |

| tsconfig.json | TypeScript configuration |



\### Exercise 4 - Component Creation



Generated the following Angular components:



```bash

ng generate component components/header

ng generate component components/footer

ng generate component components/home

ng generate component components/student

```



\## Components Implemented



\### Header Component



\- Displays the application title.

\- Displays Wipro TalentNext program information.

\- Provides a consistent application header.



\### Footer Component



\- Displays copyright information.

\- Displays developer information.

\- Provides a consistent application footer.



\### Home Component



Displays the welcome section and planned application features:



\- Student Registration

\- Student Records

\- Academic Performance

\- Backend Integration



\### Student Component



Displays sample student information:



\- Student ID

\- Student Name

\- Department

\- Email

\- Marks

\- Grade

\- Result



\### Root App Component



\- Imports all standalone components.

\- Combines components into a single application layout.

\- Maintains consistent styling and structure.



\## Application Architecture



```mermaid

flowchart TD

&#x20;   A\[main.ts] --> B\[Root App Component]

&#x20;   B --> C\[Header Component]

&#x20;   B --> D\[Home Component]

&#x20;   B --> E\[Student Component]

&#x20;   B --> F\[Footer Component]

```



\## Project Structure



```text

Day-24-Angular-Overview-and-CLI/

├── src/

│   ├── app/

│   │   ├── components/

│   │   │   ├── header/

│   │   │   │   ├── header.ts

│   │   │   │   ├── header.html

│   │   │   │   ├── header.css

│   │   │   │   └── header.spec.ts

│   │   │   ├── footer/

│   │   │   ├── home/

│   │   │   └── student/

│   │   ├── app.ts

│   │   ├── app.html

│   │   ├── app.css

│   │   ├── app.spec.ts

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



\## Angular Component Decorator



The @Component decorator defines the metadata required to create an Angular component.



| Property | Purpose |

|---|---|

| selector | Defines the custom HTML element |

| standalone | Enables standalone component architecture |

| imports | Specifies component dependencies |

| templateUrl | Specifies the HTML template |

| styleUrl | Specifies the CSS stylesheet |



\## Execution Procedure



Install project dependencies:



```bash

npm install

```



Verify Angular version:



```bash

npx ng version

```



Start the development server:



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



\## Angular CLI Commands



| Command | Description |

|---|---|

| ng version | Display Angular version |

| ng new | Create an Angular application |

| ng serve | Start development server |

| ng generate component | Generate a component |

| ng generate service | Generate a service |

| ng build | Build the application |

| ng test | Execute unit tests |



\## Testing Scenarios



| Test Case | Expected Result |

|---|---|

| Angular CLI installation | Angular version displayed |

| Application creation | Project files generated |

| Development server | Application runs on port 4200 |

| Header component | Application title displayed |

| Home component | Welcome section and feature cards displayed |

| Student component | Sample student information displayed |

| Footer component | Developer information displayed |

| Component integration | All components rendered |

| CSS styling | Application styled correctly |

| Production build | Application bundle generated |



\## Concepts Covered



\- Angular Fundamentals

\- Angular CLI

\- Standalone Components

\- Component-Based Architecture

\- Component Decorators

\- Component Selectors

\- HTML Templates

\- Component Imports

\- Component-Level Styling

\- Global CSS

\- Application Bootstrapping

\- Development Server

\- Production Build



\## Limitations



The application currently displays static student information.



Student registration, CRUD operations, dynamic data binding, services, routing and REST API integration will be implemented in subsequent hands-on exercises.



The feature cards describe planned application functionality.



\## Screenshots



Application execution screenshots are available in the screenshots directory.



\## Result



An Angular Student Management application was successfully created using Angular CLI. Header, Footer, Home and Student components were implemented and integrated using standalone component architecture.



\## Author



Shaik Abdul Kalam Azaad



Wipro TalentNext - Full Stack Development

