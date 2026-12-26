# Day 6 - API Documentation with Swagger

Today I added Swagger to the Student Management application. Swagger makes a web page that lists all my APIs, explains them, and lets me run them with a button, so I do not need Postman for a quick test.

The code is the same as Day 5 with a few additions.

## What I added

- One dependency in pom.xml: springdoc-openapi-starter-webmvc-ui, version 3.1.1.
- `OpenApiConfig.java` sets the title, version and description of the API.
- In `StudentController.java` I added @Tag, @Operation, @ApiResponses and @Parameter to describe every API and its response codes (200, 201, 400, 404, 409).
- In `Student.java` I added @Schema on the fields, with an example value for each one.

These annotations only add descriptions. They do not change how the application works.

## Database

I used the same database as Day 4 and Day 5, so make sure it exists and MySQL is running.

## Where to see it

- Swagger page: http://localhost:8080/swagger-ui/index.html
- Raw JSON of the documentation: http://localhost:8080/v3/api-docs

## How I tested from Swagger

For each API I clicked the row, then "Try it out", filled the values and clicked Execute. Then I read the response code and body below.

- POST a student gave 201
- POST the same email again gave 409
- GET /students/99 gave 404
- PUT marks with 150 gave 400
- DELETE gave 200

## What I learned

What OpenAPI and Swagger are, why documentation is useful for other developers, and how annotations describe the request, the parameters and the responses.

## Screenshots

The Swagger page and the executed requests are in the screenshots folder.
