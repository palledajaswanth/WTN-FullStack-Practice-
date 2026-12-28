

\# Day 20 - Context API and React Router



\## Overview



This hands-on exercise extends the existing Student

Management System into a multi-page React application

using React Router and Context API.



The application demonstrates client-side routing,

global authentication state, protected routes,

programmatic navigation and conditional rendering.



Previously implemented React exercises are preserved

through a dedicated Practice page.



\## Objectives



\- Create a multi-page React application.

\- Implement navigation using React Router.

\- Understand React Context API.

\- Eliminate unnecessary props drilling.

\- Create a user authentication context.

\- Implement login and logout functionality.

\- Implement protected routes.

\- Handle invalid application URLs.

\- Preserve previously implemented React exercises.



\## Technologies Used



\- React JS

\- JavaScript

\- JSX

\- CSS

\- React Router DOM

\- Context API

\- Vite

\- ESLint

\- Node.js

\- npm

\- Visual Studio Code



\## Exercises Implemented



\### Exercise 1 - Application Pages



The following pages are implemented:



\#### Home Page



\- Application introduction.

\- Student Dashboard navigation.

\- Course Management navigation.

\- Practice exercises navigation.

\- Personalized welcome message.



\#### Student Page



\- Protected Student Dashboard.

\- Authenticated username and role.

\- Student registration forms.

\- Student records and search.



\#### Courses Page



\- Course records.

\- Course IDs and names.

\- Department information.

\- Course credits.



\#### About Page



\- Application information.

\- Application features.

\- Technologies used.

\- Developer information.



\### Exercise 2 - React Router Navigation



React Router DOM is used to implement client-side

navigation between application pages.



The application uses:



\- BrowserRouter

\- Routes

\- Route

\- Link

\- NavLink

\- Navigate

\- useNavigate

\- useLocation



Navigation occurs without a complete browser

page reload.



Active navigation links are highlighted using

NavLink and CSS.



\### Exercise 3 - Context API



Context API is implemented to share authentication

information across multiple components.



The AuthContext is created using createContext().



The AuthProvider provides shared authentication

state and functions to its descendant components.



A custom useAuth hook retrieves authentication

information using useContext().



This eliminates the need to pass authentication

props through intermediate components.



\### Exercise 4 - User Authentication Context



The authentication context provides:



\- user

\- isAuthenticated

\- login()

\- logout()



The login form validates demonstration credentials

and updates the global authentication state.



The Navbar displays the authenticated username

and Logout button after successful login.



Demo credentials:



&#x20;   Username: student

&#x20;   Password: student123

&#x20;   Role: Student



These credentials are used for educational

demonstration purposes only.



\### Exercise 5 - Protected Routes



The ProtectedRoute component checks the global

authentication state before displaying the

Student Dashboard.



Unauthenticated users are redirected to the

Login page.



After successful authentication, the user is

redirected to the originally requested pathname.



Logout clears the authentication state and

redirects the user to the Home page.



\## Additional Features



\- Dedicated Practice page.

\- Custom 404 Not Found page.

\- Responsive navigation bar.

\- Empty login field validation.

\- Invalid credentials validation.

\- Conditional navigation elements.

\- Reusable authentication hook.



\## Application Routes



| Route | Page | Access |

|-------|------|--------|

| / | Home | Public |

| /students | Student Dashboard | Protected |

| /courses | Courses | Public |

| /about | About | Public |

| /practice | Previous Exercises | Public |

| /login | Login | Public |

| \* | Not Found | Public |



\## Application Architecture



BrowserRouter

└── AuthProvider

&#x20;   └── App

&#x20;       ├── Header

&#x20;       ├── Navbar

&#x20;       ├── Routes

&#x20;       │   ├── Home

&#x20;       │   ├── ProtectedRoute

&#x20;       │   │   └── Student

&#x20;       │   ├── Courses

&#x20;       │   ├── About

&#x20;       │   ├── Login

&#x20;       │   ├── Practice

&#x20;       │   └── NotFound

&#x20;       └── Footer



\## Authentication Workflow



User requests Student Dashboard

&#x20;             |

&#x20;             v

&#x20;      ProtectedRoute

&#x20;             |

&#x20;             v

&#x20;   Check Authentication

&#x20;        /          \\

&#x20;       /            \\

&#x20;Authenticated    Unauthenticated

&#x20;      |                 |

&#x20;      v                 v

&#x20;  Dashboard         Login Page

&#x20;                        |

&#x20;                        v

&#x20;                 Validate Credentials

&#x20;                        |

&#x20;                        v

&#x20;                 Update AuthContext

&#x20;                        |

&#x20;                        v

&#x20;                 Student Dashboard



\## Context API Architecture



AuthContext

&#x20;   |

&#x20;   v

AuthProvider

&#x20;   |

&#x20;   +-- user

&#x20;   +-- isAuthenticated

&#x20;   +-- login()

&#x20;   +-- logout()

&#x20;   |

&#x20;   v

useAuth()

&#x20;   |

&#x20;   +-- Navbar

&#x20;   +-- Home

&#x20;   +-- Login

&#x20;   +-- Student

&#x20;   +-- ProtectedRoute



\## Project Structure



src/

├── components/

│   ├── Navbar.jsx

│   ├── Navbar.css

│   ├── ProtectedRoute.jsx

│   └── Previous React Components

├── context/

│   ├── AuthContext.js

│   ├── AuthProvider.jsx

│   └── useAuth.js

├── pages/

│   ├── Home.jsx

│   ├── Home.css

│   ├── Student.jsx

│   ├── Student.css

│   ├── Courses.jsx

│   ├── Courses.css

│   ├── About.jsx

│   ├── About.css

│   ├── Login.jsx

│   ├── Login.css

│   ├── Practice.jsx

│   ├── Practice.css

│   ├── NotFound.jsx

│   └── NotFound.css

├── App.jsx

├── App.css

├── main.jsx

└── index.css



\## React Concepts Used



| Concept | Purpose |

|---------|---------|

| BrowserRouter | Enable browser-based routing |

| Routes | Group application routes |

| Route | Map URLs to components |

| Link | Client-side navigation |

| NavLink | Navigation with active styling |

| Navigate | Declarative redirection |

| useNavigate | Programmatic navigation |

| useLocation | Retrieve current location |

| createContext | Create shared context |

| useContext | Consume context values |

| useState | Manage authentication state |

| Context Provider | Provide shared information |

| ProtectedRoute | Control frontend route access |

| Custom Hook | Reuse authentication access |



\## Props Drilling vs Context API



| Props Drilling | Context API |

|----------------|-------------|

| Pass data through intermediate components | Access shared data directly |

| Requires repeated props forwarding | Uses Context Provider |

| Suitable for simple component trees | Useful for shared application state |

| Can increase component dependencies | Reduces unnecessary props forwarding |



\## Test Cases



| Test Case | Expected Result |

|-----------|-----------------|

| Open Home page | Home displayed |

| Open Courses page | Course records displayed |

| Open About page | Application information displayed |

| Open Practice page | Previous exercises displayed |

| Access Students without login | Redirect to Login |

| Submit empty login form | Required field error |

| Enter invalid credentials | Authentication error |

| Enter valid credentials | Student Dashboard displayed |

| Navigate after login | Authentication state retained |

| Check Navbar after login | Username and Logout displayed |

| Click Logout | Authentication state cleared |

| Access Students after logout | Redirect to Login |

| Open invalid URL | 404 page displayed |

| Refresh after login | Authentication state reset |



\## Execution



Install dependencies:



&#x20;   npm install



React Router dependency:



&#x20;   npm install react-router-dom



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



\- Single Page Applications

\- Client-side routing

\- React Router DOM

\- Declarative navigation

\- Programmatic navigation

\- Context API

\- Global state management

\- Props drilling

\- Custom hooks

\- Authentication state

\- Protected routes

\- Conditional rendering

\- Route redirection

\- Component reusability

\- Responsive navigation



\## Notes and Limitations



Authentication is implemented using hardcoded

demonstration credentials and React state.



Authentication state is not persisted after

a complete browser refresh.



Protected routes demonstrate frontend navigation

control and do not provide actual backend security.



The public Practice page intentionally retains

previous sample student and course demonstrations.



Student registration and student records are

currently frontend demonstrations.



Backend authentication, JWT and database-backed

authentication are not implemented in this exercise.



Backend REST API integration is planned for

the React evaluation exercise.



\## Screenshots



Implementation and execution screenshots are

available in the screenshots folder.



\## Result



Context API, React Router, authentication state,

login and logout functionality, and protected

routes were implemented in the Student Management

System.



The application was organized into separate pages

while preserving previously implemented React

hands-on exercises.



\## Author



Shaik Abdul Kalam Azaad



Wipro TalentNext - Full Stack Development



