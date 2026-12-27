

\# Day-13 - GenAI and Backend Mini-Project Evaluation



\## Project Name



Student Management Microservices Application



\## Project Overview



This project is a microservices-based Student Management

System developed as part of the Wipro TalentNext Full

Stack Development Hands-on Practice.



The application provides student registration, course

management and marks management functionalities through

independent Spring Boot microservices.



It integrates service discovery, API Gateway, synchronous

and asynchronous communication, fault tolerance, database

persistence, API documentation and automated testing.



Generative AI is used for test case generation, exception

analysis, SQL query generation and code review.



\## Technologies Used



1\. Java 21

2\. Spring Boot

3\. Spring REST

4\. Spring Data JPA

5\. Hibernate

6\. MySQL

7\. Netflix Eureka

8\. Spring Cloud Gateway

9\. Spring Cloud LoadBalancer

10\. OpenFeign

11\. Resilience4J

12\. Apache Kafka

13\. Docker

14\. Swagger and OpenAPI

15\. JUnit

16\. Mockito

17\. Maven

18\. Postman

19\. Git and GitHub

20\. Generative AI



\## Microservices Implemented



| Application | Port | Responsibility |

|---|---|---|

| Eureka Server | 8761 | Service registration and discovery |

| Student Service | 8081 | Student registration and management |

| Course Service | 8082 | Course management |

| Marks Service | 8083 | Marks management |

| API Gateway | 8086 | Centralized API routing |

| Apache Kafka | 9092 | Event-driven communication |



\## Features Implemented



\### Student Service



\- Student registration

\- Student retrieval

\- Student update and deletion

\- Student filtering

\- Database persistence

\- Kafka registration event publishing

\- Fault-tolerant course retrieval



\### Course Service



\- Course creation

\- Course retrieval

\- Course update and deletion

\- Department-based course filtering



\### Marks Service



\- Marks registration

\- Marks retrieval

\- Marks update and deletion

\- Student and course validation through OpenFeign

\- Complete student performance details

\- Kafka event consumption



\### Microservices Infrastructure



\- Eureka service discovery

\- Spring Cloud Gateway routing

\- Client-side load balancing

\- OpenFeign communication

\- Resilience4J circuit breaker

\- Kafka producer and consumer

\- Independent MySQL databases



\## System Architecture



```mermaid

flowchart TD

&#x20;   A\[Client / Postman] --> B\[API Gateway : 8086]



&#x20;   B --> C\[Student Service : 8081]

&#x20;   B --> D\[Course Service : 8082]

&#x20;   B --> E\[Marks Service : 8083]



&#x20;   C --> F\[(studentdb\_ms)]

&#x20;   D --> G\[(coursedb)]

&#x20;   E --> H\[(marksdb)]



&#x20;   C -->|OpenFeign and Resilience4J| D

&#x20;   E -->|OpenFeign| C

&#x20;   E -->|OpenFeign| D



&#x20;   C -->|Kafka Producer| I\[Kafka student-events : 9092]

&#x20;   I -->|Kafka Consumer| E



&#x20;   B -.-> J\[Eureka Server : 8761]

&#x20;   C -.-> J

&#x20;   D -.-> J

&#x20;   E -.-> J

```



\## Student Service API Endpoints



| Method | Endpoint | Description |

|---|---|---|

| POST | /api/students | Register student |

| GET | /api/students | Retrieve all students |

| GET | /api/students/{id} | Retrieve student by ID |

| PUT | /api/students/{id} | Update student |

| DELETE | /api/students/{id} | Delete student |

| GET | /api/students/department/{department} | Filter by department |

| GET | /api/students/name/{name} | Search by name |

| GET | /api/students/marks/{marks} | Filter by marks |



\## Course Service API Endpoints



| Method | Endpoint | Description |

|---|---|---|

| POST | /api/courses | Create course |

| GET | /api/courses | Retrieve all courses |

| GET | /api/courses/{id} | Retrieve course by ID |

| PUT | /api/courses/{id} | Update course |

| DELETE | /api/courses/{id} | Delete course |

| GET | /api/courses/department/{department} | Filter by department |



\## Marks Service API Endpoints



| Method | Endpoint | Description |

|---|---|---|

| POST | /api/marks | Register marks |

| GET | /api/marks | Retrieve all marks |

| GET | /api/marks/{id} | Retrieve marks by ID |

| PUT | /api/marks/{id} | Update marks |

| DELETE | /api/marks/{id} | Delete marks |

| GET | /api/marks/student/{studentId} | Retrieve student marks |

| GET | /api/marks/course/{courseId} | Retrieve course marks |

| GET | /api/marks/details/{id} | Retrieve complete details |



\## Resilience4J API Endpoints



| Method | Endpoint | Description |

|---|---|---|

| GET | /api/students/course/{courseId} | Fault-tolerant course retrieval |

| GET | /api/students/circuit-breaker/status | Monitor circuit breaker |



Gateway Base URL: http://localhost:8086



\## Circuit Breaker Configuration



| Parameter | Value |

|---|---|

| Circuit Breaker Name | courseService |

| Failure Rate Threshold | 50% |

| Sliding Window Size | 4 |

| Minimum Number of Calls | 4 |

| Wait Duration | 30 seconds |

| Permitted HALF\_OPEN Calls | 2 |

| Automatic State Transition | Enabled |



The circuit breaker protects Student Service from repeated

failures while communicating with Course Service.



The fallback mechanism returns an alternative response

when Course Service is unavailable.



\## Kafka Integration



| Parameter | Value |

|---|---|

| Kafka Version | 4.0.0 |

| Deployment | Docker |

| Mode | KRaft |

| Bootstrap Server | localhost:9092 |

| Topic | student-events |

| Producer | Student Service |

| Consumer | Marks Service |

| Consumer Group | marks-service-group |



\### Event Workflow



```mermaid

flowchart LR

&#x20;   A\[Student Registration] --> B\[Kafka Producer]

&#x20;   B --> C\[student-events Topic]

&#x20;   C --> D\[Kafka Consumer]

&#x20;   D --> E\[Marks Service]

```



Student registration events are published asynchronously

and consumed by Marks Service.



\## GenAI Exercises



\### Exercise 1 - REST API Test Case Generation



Generative AI was used to generate positive and negative

test cases for Student, Course and Marks REST APIs.



Test scenarios include:



\- Valid student registration

\- Invalid input validation

\- Duplicate student registration

\- Nonexistent student retrieval

\- Course management

\- Marks management

\- Gateway routing

\- Circuit breaker fallback

\- Kafka event publishing and consumption



\### Exercise 2 - Exception Analysis



Generative AI was used to explain exceptions and suggest

debugging procedures.



| Error | Suggested Resolution |

|---|---|

| Port already in use | Identify occupied ports using netstat |

| DataSource configuration failure | Verify database configuration |

| UnsatisfiedDependencyException | Verify dependency injection |

| KafkaTemplate bean not found | Add Spring Boot Kafka starter |

| FeignException | Verify remote service availability |

| CallNotPermittedException | Monitor circuit breaker recovery |

| Native memory allocation failure | Reduce JVM heap and memory pressure |



\### Exercise 3 - SQL Query Generation



Generative AI was used to generate sample SQL queries

for student, course and marks databases.



SQL concepts covered:



\- SELECT

\- WHERE

\- ORDER BY

\- GROUP BY

\- COUNT

\- MAX

\- MIN

\- AVG

\- JOIN

\- CASE expressions



The sample queries are available in:



database/sample-queries.sql



\### Exercise 4 - Service Class Review



Generative AI was used to review Student Service and

identify possible improvements.



Suggested improvements:



\- Constructor-based dependency injection

\- Input validation

\- Custom exception handling

\- Duplicate record prevention

\- Structured application logging

\- Transaction management

\- Reliable event publication

\- Mockito-based unit testing



These suggestions include potential future improvements

and are not all implemented in the current application.



\## Swagger API Documentation



| Microservice | Swagger URL |

|---|---|

| Student Service | http://localhost:8081/swagger-ui/index.html |

| Course Service | http://localhost:8082/swagger-ui/index.html |

| Marks Service | http://localhost:8083/swagger-ui/index.html |



Swagger provides interactive REST API documentation

and API execution capabilities.



\## JUnit and Mockito Testing



Student Service unit tests cover:



1\. Student registration

2\. Retrieval of all students

3\. Student retrieval by ID

4\. Student not found

5\. Kafka event prevention when database save fails



Mockito mocks the repository and Kafka producer to

test service logic independently.



Refer to the screenshots for actual execution results.



\## Database Configuration



```sql

CREATE DATABASE IF NOT EXISTS studentdb\_ms;

CREATE DATABASE IF NOT EXISTS coursedb;

CREATE DATABASE IF NOT EXISTS marksdb;

```



Each business microservice uses its own database.



Configure the DB\_PASSWORD environment variable before

starting the database-dependent applications.



Database scripts are available in the database folder.



\## Postman Collection



The exported Postman collection is available at:



postman/WTN-Student-Management.postman\_collection.json



Import the collection into Postman and configure the

baseUrl variable as http://localhost:8086.



\## Kafka Setup



```bash

docker pull apache/kafka:4.0.0



docker run -d --name wtn-kafka -p 9092:9092 apache/kafka:4.0.0

```



Create the topic:



```bash

docker exec wtn-kafka /opt/kafka/bin/kafka-topics.sh --create --topic student-events --bootstrap-server localhost:9092 --partitions 1 --replication-factor 1

```



If the container already exists:



```bash

docker start wtn-kafka

```



\## Execution Procedure



1\. Start MySQL Server.

2\. Create the required databases.

3\. Configure database environment variables.

4\. Start Docker Desktop.

5\. Start Apache Kafka.

6\. Create the student-events topic if required.

7\. Start Eureka Server.

8\. Start Student Service.

9\. Start Course Service.

10\. Start Marks Service.

11\. Start API Gateway.

12\. Verify Eureka service registration.

13\. Import the Postman collection.

14\. Execute REST API test cases.

15\. Verify Kafka producer and consumer output.

16\. Verify circuit breaker functionality.

17\. Open Swagger UI for each REST microservice.

18\. Execute JUnit and Mockito tests.



\## Memory Configuration



Recommended initial JVM arguments for systems with

limited available memory:



```text

\-Xms64m -Xmx256m

```



Start applications individually and monitor available

system memory.



\## Backend Hands-on Learning Journey



| Day | Topic |

|---|---|

| Day-01 | Spring REST |

| Day-02 | Spring Data JPA |

| Day-03 | Advanced JPA |

| Day-04 | Exception Handling and Validation |

| Day-05 | Spring Testing and Mocking |

| Day-06 | Swagger and OpenAPI |

| Day-07 | Introduction to Microservices |

| Day-08 | Monolith to Microservices |

| Day-09 | Netflix OSS and Spring Cloud |

| Day-10 | Spring Cloud Gateway |

| Day-11 | Resilience4J Circuit Breaker |

| Day-12 | Apache Kafka |

| Day-13 | GenAI and Backend Evaluation |



\## Project Limitations



The application is developed for hands-on learning.



Kafka uses a single broker and plain-text events.

Database persistence and event publication are separate

operations.



Production-grade authentication, distributed transaction

management and guaranteed event publication are outside

the scope of this backend mini-project.



\## GitHub Repository



https://github.com/klu2300031662/WTN-FullStack-Practice



\## Developed By



Shaik Abdul Kalam Azaad



\## Note



This project is developed as part of the Wipro TalentNext

Full Stack Development Hands-on Practice.



