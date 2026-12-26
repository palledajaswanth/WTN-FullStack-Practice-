# Day 8 - Convert Monolith into Microservices

Yesterday (Day 7) I had one big application with four modules. Today I split it into three small applications. Each one runs on its own port, has its own code and has its own database.

- Student Service runs on port 8081 and uses the database `student_db`
- Course Service runs on port 8082 and uses the database `course_db`
- Marks Service runs on port 8083 and uses the database `marks_db`

The Department module is not a separate service in this lab, so the department is now just a text field in Student and Course.

## What changed from the monolith

In the monolith, one service could call another service with a normal Java method call. Now the services are separate applications, so that is not possible. The Marks Service only stores the studentId and the courseId. It does not check if that student or course really exists. I will fix this on Day 9 with Eureka and OpenFeign.

## Create the databases

    CREATE DATABASE student_db;
    CREATE DATABASE course_db;
    CREATE DATABASE marks_db;

## How to run

I opened the three projects and ran each one in its own terminal:

    cd student-service
    .\mvnw spring-boot:run

and the same for course-service and marks-service. All three can run at the same time because they use different ports.

## APIs

Student Service (8081): POST, GET, PUT and DELETE on /students
Course Service (8082): POST, GET, PUT and DELETE on /courses
Marks Service (8083): POST /marks, GET /marks, GET /marks/{id}, GET /marks/student/{id}, GET /marks/course/{id}, DELETE /marks/{id}

## How I tested

I tested each service alone in Postman using its own port. Then I stopped the Course Service and checked that the Student Service and Marks Service still worked. This shows that the services are independent, and one service going down does not stop the others.

## What I learned

- What a microservice is and how it is different from a module in a monolith.
- Each service has its own project, its own port and its own database.
- The price of splitting is that services cannot call each other directly. They need a way to find and talk to each other, which is what Eureka and OpenFeign do tomorrow.

## Screenshots

In the screenshots folder.
