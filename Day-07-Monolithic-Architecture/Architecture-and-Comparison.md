# Day 7 - Monolithic Architecture

## Exercise 2: Dependencies between modules

| Module | Depends on | Why |
|---|---|---|
| Department | nobody | independent module |
| Course | Department | a course belongs to a department |
| Student | Department | a student belongs to a department |
| Marks | Student, Course, Department | marks belong to a student and a course; the report shows the department |

## Exercise 3: Architecture of the monolithic application

```
                 Client (Postman / Browser / Swagger)
                                 |
                                 v
 +--------------------------------------------------------------+
 |        ONE Spring Boot application  (one JAR, port 8080)     |
 |                                                              |
 |  +------------+  +-----------+  +-----------+  +-----------+ |
 |  | Department |  |  Course   |  |  Student  |  |   Marks   | |
 |  | Controller |  | Controller|  | Controller|  | Controller| |
 |  +------------+  +-----------+  +-----------+  +-----------+ |
 |  | Department |  |  Course   |  |  Student  |  |   Marks   | |
 |  | Service    |<-| Service   |  | Service   |<-| Service   | |
 |  +------------+  +-----------+  +-----------+  +-----------+ |
 |  | Department |  |  Course   |  |  Student  |  |   Marks   | |
 |  | Repository |  | Repository|  | Repository|  | Repository| |
 |  +------------+  +-----------+  +-----------+  +-----------+ |
 |    (Course, Student and Marks services call other services   |
 |     directly with normal Java method calls)                  |
 +------------------------------+-------------------------------+
                                |
                                v
                  ONE MySQL database: studentdb7
        (tables: department, course, students, marks)
```

## Exercise 4: Monolithic vs Microservices

| Point | Monolithic | Microservices |
|---|---|---|
| Structure | One application with all modules | Many small applications, one per module |
| Deployment | Deploy everything together | Deploy each service separately |
| Database | One shared database | Each service has its own database |
| Communication | Java method calls (fast) | REST / messaging over the network |
| Scaling | Scale the whole application | Scale only the busy service |
| Failure | One bug can bring down everything | One service fails, others keep running |
| Technology | One technology stack | Each service can use a different one |
| Development | Simple to start, hard to manage when big | More setup, easier for big teams |
| Testing | Easy end-to-end testing | Harder, needs many services running |
| Example here | Day 7 (this project) | Day 8 (Student, Course, Marks services) |
