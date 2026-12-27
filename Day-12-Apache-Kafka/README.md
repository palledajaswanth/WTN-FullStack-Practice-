

\# Day-12 - Event-Driven Microservices using Apache Kafka



\## Project Overview



This project implements event-driven communication in

the Student Management Microservices application using

Apache Kafka.



Whenever a student is registered in Student Service,

a registration event is published to the student-events

Kafka topic and consumed by Marks Service.



\## Technologies Used



1\. Java 21

2\. Spring Boot

3\. Apache Kafka

4\. Spring Kafka

5\. Docker

6\. Spring Cloud Gateway

7\. Netflix Eureka

8\. OpenFeign

9\. Resilience4J

10\. Spring Data JPA

11\. MySQL

12\. Maven

13\. Postman



\## Microservices Implemented



| Application | Port |

|---|---|

| Eureka Server | 8761 |

| Student Service | 8081 |

| Course Service | 8082 |

| Marks Service | 8083 |

| API Gateway | 8086 |

| Apache Kafka | 9092 |



\## Features Implemented



\- Apache Kafka broker setup using Docker

\- Kafka configuration using KRaft mode

\- Kafka topic creation

\- Independent Kafka producer and consumer testing

\- Kafka producer integration in Student Service

\- Kafka consumer integration in Marks Service

\- Student registration event publishing

\- Event consumption and display

\- Asynchronous microservices communication

\- Consumer group and offset monitoring

\- Consumer recovery demonstration



\## System Architecture



```mermaid

flowchart TD

&#x20;   A\[Client / Postman] --> B\[API Gateway : 8086]



&#x20;   B --> C\[Student Service : 8081]

&#x20;   B --> D\[Course Service : 8082]

&#x20;   B --> E\[Marks Service : 8083]



&#x20;   C --> F\[Kafka Producer]

&#x20;   F --> G\[Apache Kafka : 9092]

&#x20;   G --> H\[student-events Topic]

&#x20;   H --> I\[Kafka Consumer]

&#x20;   I --> E



&#x20;   C --> J\[(studentdb\_ms)]

&#x20;   D --> K\[(coursedb)]

&#x20;   E --> L\[(marksdb)]



&#x20;   B -.-> M\[Eureka Server : 8761]

&#x20;   C -.-> M

&#x20;   D -.-> M

&#x20;   E -.-> M



&#x20;   C -->|Resilience4J and OpenFeign| D

```



\## Kafka Configuration



| Parameter | Value |

|---|---|

| Kafka Version | 4.0.0 |

| Deployment | Docker |

| Kafka Mode | KRaft |

| Container Name | wtn-kafka |

| Bootstrap Server | localhost:9092 |

| Topic Name | student-events |

| Partitions | 1 |

| Replication Factor | 1 |

| Consumer Group | marks-service-group |

| Key Serializer | StringSerializer |

| Value Serializer | StringSerializer |

| Offset Reset | latest |



\## Kafka Setup



Download the Apache Kafka Docker image:



```bash

docker pull apache/kafka:4.0.0

```



Start the Kafka container:



```bash

docker run -d --name wtn-kafka -p 9092:9092 apache/kafka:4.0.0

```



Create the Kafka topic:



```bash

docker exec wtn-kafka /opt/kafka/bin/kafka-topics.sh --create --topic student-events --bootstrap-server localhost:9092 --partitions 1 --replication-factor 1

```



List available topics:



```bash

docker exec wtn-kafka /opt/kafka/bin/kafka-topics.sh --list --bootstrap-server localhost:9092

```



Restart an existing Kafka container:



```bash

docker start wtn-kafka

```



\## Kafka Producer



Student Service uses KafkaTemplate to publish student

registration events to the student-events topic.



The student ID is used as the Kafka message key.



The producer displays the topic, partition and offset

after successful message publication.



\## Kafka Consumer



Marks Service uses the @KafkaListener annotation to

consume messages from the student-events topic.



The consumer receives and displays student registration

events in the application console.



\## Event-Driven Workflow



```mermaid

sequenceDiagram

&#x20;   participant Client

&#x20;   participant Gateway

&#x20;   participant Student as Student Service

&#x20;   participant DB as MySQL

&#x20;   participant Kafka

&#x20;   participant Marks as Marks Service



&#x20;   Client->>Gateway: POST /api/students

&#x20;   Gateway->>Student: Register Student

&#x20;   Student->>DB: Save Student

&#x20;   DB-->>Student: Saved Student

&#x20;   Student->>Kafka: Publish Registration Event

&#x20;   Student-->>Gateway: Student Response

&#x20;   Gateway-->>Client: Registration Successful

&#x20;   Kafka->>Marks: Consume Registration Event

&#x20;   Marks->>Marks: Display Event

```



\## API Endpoints



| Method | Endpoint | Description |

|---|---|---|

| POST | /api/students | Register student and publish event |

| GET | /api/students | Retrieve student records |

| GET | /api/courses | Retrieve course records |

| GET | /api/marks | Retrieve marks records |

| GET | /api/students/course/{courseId} | Fault-tolerant course retrieval |

| GET | /api/students/circuit-breaker/status | Monitor circuit breaker |



Gateway Base URL: http://localhost:8086



Direct Student Service URL: http://localhost:8081



\## Sample Student Registration



```json

{

&#x20;   "studentId": 1201,

&#x20;   "studentName": "Rahul",

&#x20;   "department": "CSE",

&#x20;   "email": "rahul@example.com",

&#x20;   "marks": 92

}

```



\## Sample Kafka Event



```text

STUDENT\_REGISTERED | Student ID: 1201 | Name: Rahul | Department: CSE

```



\## Sample Producer Output



```text

Kafka Event Published: STUDENT\_REGISTERED | Student ID: 1201 | Name: Rahul | Department: CSE



Topic: student-events

Partition: 0

Offset: 3

```



\## Sample Consumer Output



```text

Kafka Event Received in Marks Service



STUDENT\_REGISTERED | Student ID: 1201 | Name: Rahul | Department: CSE

```



\## Test Scenarios



| Scenario | Expected Result |

|---|---|

| Kafka broker startup | Broker running successfully |

| Topic creation | student-events topic available |

| Console producer and consumer | Messages published and received |

| Student registration | Student saved in MySQL |

| Kafka producer | Registration event published |

| Kafka consumer | Registration event received |

| Multiple registrations | Multiple events processed |

| Marks Service unavailable | Event retained in Kafka |

| Marks Service restarted | Pending event consumed |

| Consumer group monitoring | Consumer lag reaches zero |



\## Database Configuration



```sql

CREATE DATABASE IF NOT EXISTS studentdb\_ms;

CREATE DATABASE IF NOT EXISTS coursedb;

CREATE DATABASE IF NOT EXISTS marksdb;

```



Configure the DB\_PASSWORD environment variable before

starting the database-dependent microservices.



\## Execution Procedure



1\. Start Docker Desktop.

2\. Start MySQL Server.

3\. Start the Kafka broker.

4\. Create the student-events topic if required.

5\. Start Eureka Server.

6\. Start Student Service.

7\. Start Course Service.

8\. Start Marks Service.

9\. Start API Gateway.

10\. Verify Eureka service registration.

11\. Wait for Kafka consumer partition assignment.

12\. Register a student using Postman.

13\. Verify Kafka producer console output.

14\. Verify Kafka consumer console output.

15\. Stop Marks Service and register another student.

16\. Restart Marks Service and verify pending events.

17\. Monitor the Kafka consumer group.



\## Troubleshooting



\### KafkaTemplate Bean Not Found



Spring Boot 4 requires the Kafka auto-configuration

module for automatic KafkaTemplate creation.



The standalone spring-kafka dependency was replaced

with spring-boot-starter-kafka in Student Service and

Marks Service.



\### Java Native Memory Allocation Error



Running multiple Spring Boot applications along with

Docker, Kafka, MySQL and STS can cause memory pressure.



Recommended initial JVM arguments:



```text

\-Xms64m -Xmx256m

```



Applications can also be started individually to reduce

memory pressure.



For direct Kafka integration testing, Course Service and

API Gateway are optional.



\## OpenFeign vs Apache Kafka



| Feature | OpenFeign | Apache Kafka |

|---|---|---|

| Communication | Synchronous | Asynchronous |

| Mechanism | HTTP REST | Event Streaming |

| Receiver Availability | Required during request | Can consume after recovery |

| Message Storage | Not provided | Kafka Topic |

| Application Coupling | Relatively tighter | Looser |



\## Concepts Learned



\- Event-driven microservices architecture

\- Apache Kafka broker

\- KRaft mode

\- Kafka topics and partitions

\- Kafka producer and consumer

\- KafkaTemplate

\- KafkaListener

\- Consumer groups

\- Message offsets

\- Consumer lag

\- Asynchronous communication

\- Consumer recovery



\## Limitations



This implementation uses plain-text events and a

single Kafka broker for learning purposes.



Database persistence and Kafka event publication are

separate operations. Guaranteed event delivery would

require additional reliability mechanisms.



\## Note



This project is developed as part of the Wipro TalentNext

Full Stack Development Hands-on Practice.



