# Day 10 - Spring Cloud Gateway

On Day 9 I had to remember a different port for each service. Today I added an API Gateway so that all requests can go through one port, 8080.

## Projects used

| Project | Port |
|---|---|
| api-gateway | 8080 |
| eureka-server (from Day 9) | 8761 |
| student-service (from Day 9) | 8081 |
| course-service (from Day 9) | 8082 |
| marks-service (from Day 9) | 8083 |

Spring Boot 4.2.1 and Spring Cloud 2026.0.1.

## Routes

| Gateway path | Goes to |
|---|---|
| /api/students/** | student-service |
| /api/courses/** | course-service |
| /api/marks/** | marks-service |

`lb://` means the Gateway finds the service in Eureka. `StripPrefix=1` removes `/api` before forwarding.

I also enabled the discovery locator, so a service can be reached by its name, for example `/student-service/students`.

## How to run

Start MySQL. Start eureka-server, then the three services from the Day 9 folder, then the gateway:

    cd api-gateway
    .\mvnw spring-boot:run

## How I tested

- GET http://localhost:8080/api/students
- GET http://localhost:8080/api/courses
- GET http://localhost:8080/api/marks
- GET http://localhost:8080/student-service/students
- GET http://localhost:8081/students (direct, to compare)

## Direct access and Gateway access

| Direct | Through Gateway |
|---|---|
| The client needs each service's port | The client needs only port 8080 |
| The path is /students | The path is /api/students |
| The request goes straight to the service | The Gateway finds the service in Eureka and forwards it |

The student data was the same both ways.

## Screenshots

In the Screenshots folder.
