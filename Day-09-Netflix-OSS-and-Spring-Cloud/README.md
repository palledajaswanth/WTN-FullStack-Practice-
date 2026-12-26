# Day 9 - Netflix OSS and Spring Cloud

On Day 8 my three services could not talk to each other. Today I added a Eureka Server so they can register, and I used OpenFeign so that Marks Service can call Student Service and Course Service.

## Projects

| Project | Port | Database |
|---|---|---|
| eureka-server | 8761 | none |
| student-service | 8081 | student_db |
| course-service | 8082 | course_db |
| marks-service | 8083 | marks_db |

Spring Boot 4.2.1 and Spring Cloud 2026.0.1.

## How it works

- Eureka Server keeps a list of the running services.
- Each service registers itself with Eureka using its name.
- Marks Service uses OpenFeign to call the other two services by name, without writing their URLs in the code.
- Spring Cloud LoadBalancer chooses which running copy of a service gets the call.
- Before saving marks, Marks Service checks that the student and the course exist.

## How to run

Start MySQL. In each `application.properties`, replace `your_password_here` with your MySQL password. Then run each project in its own terminal, starting with eureka-server:

    cd eureka-server
    .\mvnw spring-boot:run

Do the same for student-service, course-service and marks-service. Open http://localhost:8761 to see the registered services.

## How I tested

POST http://localhost:8083/marks

| studentId | courseId | Result |
|---|---|---|
| 1 | 1 | 201 Created |
| 99 | 1 | 404, Student not found with id 99 |
| 1 | 99 | 404, Course not found with id 99 |

On Day 8, marks could be saved for a student or course that did not exist. Now they are rejected.

## What I learned

- What service discovery is and why microservices need it.
- How to register a service with Eureka.
- How to call one service from another using OpenFeign.

## Screenshots

In the Screenshots folder.
