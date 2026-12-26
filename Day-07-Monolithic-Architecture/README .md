# Day 7 - Monolithic Architecture

This lab is the start of microservices. First I built a monolithic application, which means everything is in one Spring Boot project with one database. Tomorrow I will break it into separate services.

Database: `studentdb7`

    CREATE DATABASE studentdb7;

The project needs these dependencies: Spring Web, Spring Data JPA, MySQL Driver and Validation.

## The four modules

Each module is a separate package with its own entity, repository, service and controller.

- department: the departments (id and name)
- course: the courses (name, credits and the department id)
- student: the students (name, email and the department id)
- marks: the marks of a student in a course (student id, course id and marks)

The tables store only the ids of the other modules, not the full objects.

## How the modules depend on each other

- Course needs Department.
- Student needs Department.
- Marks needs Student and Course, and the report also uses Department.

In the code, a service calls another service like a normal Java method. For example, before saving a course, CourseService asks DepartmentService if that department exists. If it does not, the API gives 404.

## APIs

- POST and GET on /departments, /courses and /students
- POST /marks and GET /marks
- GET /marks/student/{id} gives all the marks of one student
- GET /marks/report/{id} gives a report with the student name, department name, course names, marks and the average

The report API uses all four modules in one request. That is easy here because everything is in one application.

## Order to test in Postman

1. Add a department
2. Add courses with that department id
3. Add a student with the department id
4. Add marks with the student id and the course id
5. Open the report URL

## Other documents in this folder

`Architecture-and-Comparison.md` has the dependency table, the architecture diagram and the difference between monolithic and microservices architecture, which were the written exercises.

## What I learned

What a monolith is, how modules depend on each other, and what the good and bad points are: it is simple to build and test, but one big application is harder to scale and one bug can affect everything.

## Screenshots

In the screenshots folder.
