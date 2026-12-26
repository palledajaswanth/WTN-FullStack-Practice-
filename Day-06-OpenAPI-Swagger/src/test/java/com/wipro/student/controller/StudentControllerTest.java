package com.wipro.student.controller;

import com.wipro.student.exception.GlobalExceptionHandler;
import com.wipro.student.exception.StudentNotFoundException;
import com.wipro.student.model.Student;
import com.wipro.student.service.StudentService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

// Exercise 4: integration-style tests for the REST endpoints using MockMvc.
// MockMvc sends fake HTTP requests to the controller, without starting a real server.
@ExtendWith(MockitoExtension.class)
class StudentControllerTest {

    @Mock
    private StudentService studentService;

    @InjectMocks
    private StudentController studentController;

    private MockMvc mockMvc;
    private Student student;

    @BeforeEach
    void setUp() {
        // setControllerAdvice -> so our GlobalExceptionHandler is used (404, 400 ...)
        mockMvc = MockMvcBuilders.standaloneSetup(studentController)
                .setControllerAdvice(new GlobalExceptionHandler())
                .build();

        student = new Student();
        student.setStudentId(1);
        student.setStudentName("Ravi");
        student.setDepartment("CSE");
        student.setEmail("ravi@gmail.com");
        student.setMarks(85);
    }

    @Test
    void getAllStudents_returns200() throws Exception {
        when(studentService.getAllStudents()).thenReturn(List.of(student));

        mockMvc.perform(get("/students"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].studentName").value("Ravi"));
    }

    @Test
    void getStudentById_returns200() throws Exception {
        when(studentService.getStudentById(1)).thenReturn(student);

        mockMvc.perform(get("/students/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.email").value("ravi@gmail.com"));
    }

    @Test
    void getStudentById_notFound_returns404() throws Exception {
        when(studentService.getStudentById(99))
                .thenThrow(new StudentNotFoundException("Student not found with id 99"));

        mockMvc.perform(get("/students/99"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.message").value("Student not found with id 99"));
    }

    @Test
    void addStudent_valid_returns201() throws Exception {
        when(studentService.addStudent(any(Student.class))).thenReturn(student);

        String json = "{\"studentName\":\"Ravi\",\"department\":\"CSE\","
                + "\"email\":\"ravi@gmail.com\",\"marks\":85}";

        mockMvc.perform(post("/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.studentName").value("Ravi"));
    }

    @Test
    void addStudent_emptyName_returns400() throws Exception {
        String json = "{\"studentName\":\"\",\"department\":\"CSE\","
                + "\"email\":\"ravi@gmail.com\",\"marks\":85}";

        mockMvc.perform(post("/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message.studentName").value("Student name cannot be empty"));
    }

    @Test
    void deleteStudent_returns200() throws Exception {
        mockMvc.perform(delete("/students/1"))
                .andExpect(status().isOk())
                .andExpect(content().string("Student deleted successfully"));

        verify(studentService).deleteStudent(1);
    }
}