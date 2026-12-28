# Day 11 - Circuit Breaker using Resilience4J

In this lab I added a Resilience4J circuit breaker to Student Service so that when Course Service is unavailable, Student Service returns a clean fallback message instead of failing with an error.

## Projects used

| Project | Port | Role |
|---|---|---|
| eureka-server (from Day 9) | 8761 | Service registry |
| course-service (from Day 9) | 8082 | Provides `/courses` |
| student-service (Day 11 copy) | 8081 | Calls Course Service via OpenFeign + Resilience4J |

Spring Boot `4.2.1`, Java `17`, Spring Cloud `2026.0.1`.

## What I added to Student Service

- Dependencies in `pom.xml`:
  - `spring-cloud-starter-openfeign`
  - `spring-cloud-starter-circuitbreaker-resilience4j`
- `@EnableFeignClients` on `StudentServiceApplication.java`
- `client/CourseClient.java`: OpenFeign client calling `course-service` (`GET /courses`)
- `config/ResilienceConfig.java`: configures the `courseService` circuit breaker and tracks state transitions
- `controller/CourseInfoController.java`: exposes endpoints to fetch courses through the circuit breaker and inspect the current state

## Circuit breaker configuration

- Sliding window size: `5` calls
- Minimum number of calls: `5`
- Failure rate threshold: `50%`
- Wait duration in `OPEN` state: `15` seconds
- Permitted calls in `HALF_OPEN` state: `2`
- Automatic transition from `OPEN` to `HALF_OPEN`: enabled
- Timeout duration (`TimeLimiter`): `3` seconds
- Fallback response: `"Course Service is unavailable. Please try again later."`

## Circuit breaker states

- `CLOSED`: calls go normally to Course Service.
- `OPEN`: after failures cross the threshold, calls are short-circuited and the fallback message is returned immediately.
- `HALF_OPEN`: after 15 seconds, 2 test calls are allowed through to check whether Course Service has recovered.

## APIs (port 8081)

- `GET http://localhost:8081/students/available-courses`
- `GET http://localhost:8081/students/circuit-state`

## How to run

Start MySQL, set your `DB_PASSWORD` environment variable in PowerShell (do not hardcode it in `application.properties`), then start `eureka-server` and `course-service` from Day 9, and finally `student-service` in Day 11:

    $env:DB_PASSWORD = (New-Object PSCredential 'root', (Read-Host -Prompt 'Enter DB_PASSWORD' -AsSecureString)).GetNetworkCredential().Password
    cd Day-11-Circuit-Breaker\student-service
    .\mvnw spring-boot:run

## How to test

1. `GET http://localhost:8081/students/available-courses` -> returns the course list (`200 OK`).
2. `GET http://localhost:8081/students/circuit-state` -> `CLOSED`.
3. Stop `course-service` (`Ctrl + C`), then call `GET /students/available-courses` 5 times -> returns `"Course Service is unavailable. Please try again later."`.
4. `GET http://localhost:8081/students/circuit-state` -> `OPEN`.
5. Wait 15 seconds and check `GET /students/circuit-state` -> `HALF_OPEN`.
6. Restart `course-service`, wait for Eureka registration (~30–60 seconds), and call `GET /students/available-courses` twice -> returns the course list again.
7. `GET http://localhost:8081/students/circuit-state` -> `CLOSED`.

## What I learned

- Why microservices need circuit breakers to prevent cascading failures when a downstream service goes down.
- How Resilience4J transitions between `CLOSED`, `OPEN`, and `HALF_OPEN` states and returns a fallback response.

## Screenshots

Saved in `Day-11-Circuit-Breaker/student-service/Screenshots/`.
