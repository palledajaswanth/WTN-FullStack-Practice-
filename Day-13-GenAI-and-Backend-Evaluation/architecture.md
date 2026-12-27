

\# Student Management Microservices Architecture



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



