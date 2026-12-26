package com.wipro.student.controller;

import com.wipro.student.exception.ErrorResponse;
import com.wipro.student.model.Student;
import com.wipro.student.service.StudentService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.ArraySchema;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/students")
@Tag(name = "Student APIs", description = "Create, read, update and delete students")
public class StudentController {

    @Autowired
    private StudentService studentService;

    // ---------------- GET all ----------------
    @Operation(summary = "Get all students", description = "Returns the list of all students")
    @ApiResponse(responseCode = "200", description = "List of students returned",
            content = @Content(mediaType = "application/json",
                    array = @ArraySchema(schema = @Schema(implementation = Student.class))))
    @GetMapping
    public List<Student> getAllStudents() {
        return studentService.getAllStudents();
    }

    // ---------------- GET by id ----------------
    @Operation(summary = "Get a student by id", description = "Returns one student for the given id")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Student found",
                    content = @Content(schema = @Schema(implementation = Student.class))),
            @ApiResponse(responseCode = "404", description = "Student not found",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    @GetMapping("/{id}")
    public Student getStudentById(
            @Parameter(description = "Id of the student", example = "1") @PathVariable int id) {
        return studentService.getStudentById(id);
    }

    // ---------------- POST ----------------
    @Operation(summary = "Add a new student", description = "Saves a new student. Email must be unique.")
    @ApiResponses({
            @ApiResponse(responseCode = "201", description = "Student created",
                    content = @Content(schema = @Schema(implementation = Student.class))),
            @ApiResponse(responseCode = "400", description = "Validation failed (empty name, bad email, marks not 0-100)",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
            @ApiResponse(responseCode = "409", description = "A student with this email already exists",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    @PostMapping
    public ResponseEntity<Student> addStudent(@Valid @RequestBody Student student) {
        return ResponseEntity.status(HttpStatus.CREATED).body(studentService.addStudent(student));
    }

    // ---------------- PUT (full update) ----------------
    @Operation(summary = "Update a student", description = "Replaces the details of an existing student")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Student updated",
                    content = @Content(schema = @Schema(implementation = Student.class))),
            @ApiResponse(responseCode = "400", description = "Validation failed",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
            @ApiResponse(responseCode = "404", description = "Student not found",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    @PutMapping("/{id}")
    public Student updateStudent(
            @Parameter(description = "Id of the student to update", example = "1") @PathVariable int id,
            @Valid @RequestBody Student student) {
        return studentService.updateStudent(id, student);
    }

    // ---------------- PUT (marks only) ----------------
    @Operation(summary = "Update only the marks", description = "Changes the marks of a student. Marks must be 0 to 100.")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Marks updated",
                    content = @Content(schema = @Schema(implementation = Student.class))),
            @ApiResponse(responseCode = "400", description = "Marks outside 0-100",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
            @ApiResponse(responseCode = "404", description = "Student not found",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    @PutMapping("/{id}/marks/{marks}")
    public Student updateMarks(
            @Parameter(description = "Id of the student", example = "1") @PathVariable int id,
            @Parameter(description = "New marks (0 to 100)", example = "95") @PathVariable double marks) {
        return studentService.updateMarks(id, marks);
    }

    // ---------------- DELETE ----------------
    @Operation(summary = "Delete a student", description = "Removes the student with the given id")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Student deleted"),
            @ApiResponse(responseCode = "404", description = "Student not found",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    @DeleteMapping("/{id}")
    public String deleteStudent(
            @Parameter(description = "Id of the student to delete", example = "1") @PathVariable int id) {
        studentService.deleteStudent(id);
        return "Student deleted successfully";
    }
}