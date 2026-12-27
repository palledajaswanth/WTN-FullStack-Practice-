

**# Day 15 - React Components and JSX**



**## Overview**



**This hands-on exercise demonstrates React functional**

**components, JSX, component reusability and component**

**composition using the Student Management System.**



**## Objectives**



**- Create Header and Footer components.**

**- Create StudentList and StudentDetails components.**

**- Display components inside App.jsx.**

**- Develop a reusable StudentCard component.**

**- Display five student records using component composition.**

**- Apply individual component styling using CSS.**



**## Technologies Used**



**- React JS**

**- JavaScript**

**- JSX**

**- CSS**

**- Vite**

**- ESLint**

**- Node.js**

**- npm**

**- Visual Studio Code**



**## Components Implemented**



**| Component | Responsibility |**

**|-----------|----------------|**

**| Header | Displays application title and subtitle |**

**| Footer | Displays application footer |**

**| StudentList | Maintains and displays student records |**

**| StudentCard | Provides a reusable student card |**

**| StudentDetails | Displays individual student details |**

**| App | Combines all application components |**



**## Component Architecture**



**App**

**├── Header**

**├── StudentList**

**│   └── StudentCard (reused five times)**

**│       └── StudentDetails**

**└── Footer**



**## Student Records**



**| ID | Name | Department | Marks |**

**|----|------|------------|-------|**

**| 101 | Rahul | CSE | 95 |**

**| 102 | Priya | ECE | 89 |**

**| 103 | Arjun | CSE | 92 |**

**| 104 | Sneha | IT | 87 |**

**| 105 | Karthik | CSE | 96 |**



**## Features**



**- Modular component-based architecture**

**- Reusable functional components**

**- Dynamic list rendering using map()**

**- Unique keys for list elements**

**- Passing student information using props**

**- Responsive CSS Grid layout**

**- Student card hover effects**

**- Total student count display**



**## Project Structure**



**src/**

**├── components/**

**│   ├── Header.jsx**

**│   ├── Header.css**

**│   ├── Footer.jsx**

**│   ├── Footer.css**

**│   ├── StudentList.jsx**

**│   ├── StudentList.css**

**│   ├── StudentCard.jsx**

**│   ├── StudentCard.css**

**│   ├── StudentDetails.jsx**

**│   ├── StudentDetails.css**

**│   ├── Welcome.jsx**

**│   └── Welcome.css**

**├── App.jsx**

**├── App.css**

**├── index.css**

**└── main.jsx**



**## Execution**



**Install dependencies:**



&#x20;   **npm install**



**Start the development server:**



&#x20;   **npm run dev**



**Open http://localhost:5173/ or the URL displayed**

**in the terminal.**



**Check code quality:**



&#x20;   **npm run lint**



**Generate production build:**



&#x20;   **npm run build**



**## Concepts Learned**



**- Functional components**

**- JSX syntax and expressions**

**- Component composition**

**- Component reusability**

**- Component imports and exports**

**- List rendering**

**- React keys**

**- Basic props**

**- Component-specific CSS**



**## Output**



**The application displays five student records using**

**reusable StudentCard components, along with a header,**

**footer and total student count.**



**The student records are static sample data. Backend**

**and database integration are not included in this exercise.**



**## Screenshots**



**Implementation and execution screenshots are available**

**in the screenshots folder.**



**## Result**



**React components and JSX were implemented to create**

**a modular, reusable and responsive Student Management**

**System interface.**



**## Author**



**Shaik Abdul Kalam Azaad**



**Wipro TalentNext - Full Stack Development**



