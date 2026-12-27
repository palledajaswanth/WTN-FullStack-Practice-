\# Day 14 - Introduction to React and Project Setup



\## Overview



This hands-on exercise introduces React JS and project setup using Vite. A Welcome component is developed to display student information as part of the Student Management System.



\## Objectives



\- Install Node.js and npm.

\- Create a React application using Vite.

\- Understand the React project structure.

\- Develop a functional Welcome component using JSX.

\- Apply styling using CSS.

\- Execute the application and generate a production build.



\## Technologies Used



\- React JS

\- JavaScript

\- JSX

\- CSS

\- Vite

\- ESLint

\- Node.js v26.15.1

\- npm v11.21.3

\- Visual Studio Code



\## Implementation



The Welcome component displays student ID, student name, department, email and marks. The component is imported into App.jsx and rendered using React DOM. Separate CSS files are used for component and application styling.



\## Project Structure



```text

src/

&#x20; components/

&#x20;   Welcome.jsx

&#x20;   Welcome.css

&#x20; App.jsx

&#x20; App.css

&#x20; index.css

&#x20; main.jsx

public/

package.json

package-lock.json

index.html

vite.config.js

screenshots/

README.md

```



\## Execution



Install dependencies:



```bash

npm install

```



Start the development server:



```bash

npm run dev

```



Open http://localhost:5173/ or the URL displayed in the terminal.



Generate the production build:



```bash

npm run build

```



\## Concepts Learned



\- React project initialization

\- Functional components

\- JSX syntax

\- Component imports and exports

\- CSS styling

\- React DOM rendering

\- Vite development server and production build



\## Output



The application displays a styled Welcome page containing sample student information. The information is static and is not connected to a backend or database.



\## Screenshots



Execution screenshots are available in the screenshots folder.



\## Result



A React application was created and executed using Vite, demonstrating functional components, JSX and CSS styling.



\## Author



Shaik Abdul Kalam Azaad



Wipro TalentNext - Full Stack Development

