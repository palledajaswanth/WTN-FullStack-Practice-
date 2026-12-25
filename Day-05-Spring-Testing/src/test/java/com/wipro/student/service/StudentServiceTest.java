package com.wipro.student.service;

import com.wipro.student.exception.DuplicateStudentException;
import com.wipro.student.exception.InvalidMarksException;
import com.wipro.student.exception.StudentNotFoundException;
import com.wipro.student.model.Student;
import com.wipro.student.repository.StudentRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

// Exercise 3: Mockito.
// MockitoExtension lets us use @Mock and @InjectMocks.
@ExtendWith(MockitoExtension.class)
class StudentServiceTest {

    // A FAKE repository. It does not touch MySQL. We decide what it returns.
    @Mock
    private StudentRepository studentRepository;

    // The REAL service. Mockito puts the fake repository inside it.
    @InjectMocks
    private StudentService studentService;

    private Student student;

    // Runs before every test: prepares one sample student
    @BeforeEach
    void setUp() {
        student = new Student();
        student.setStudentId(1);
        student.setStudentName("Ravi");
        student.setDepartment("CSE");
        student.setEmail("ravi@gmail.com");
        student.setMarks(85);
    }

    // ---------------- Test 1: Student creation ----------------

    @Test
    void addStudent_success() {
        // Arrange: tell the fake repository what to answer
        when(studentRepository.existsByEmail("ravi@gmail.com")).thenReturn(false);
        when(studentRepository.save(student)).thenReturn(student);

        // Act: call the real method
        Student saved = studentService.addStudent(student);

        // Assert: check the result
        assertNotNull(saved);
        assertEquals("Ravi", saved.getStudentName());
        verify(studentRepository, times(1)).save(student);
    }

    @Test
    void addStudent_duplicateEmail_throwsException() {
        when(studentRepository.existsByEmail("ravi@gmail.com")).thenReturn(true);

        assertThrows(DuplicateStudentException.class, () -> studentService.addStudent(student));

        // the student must NOT be saved
        verify(studentRepository, never()).save(any(Student.class));
    }

    // ---------------- Test 2: Student retrieval ----------------

    @Test
    void getStudentById_success() {
        when(studentRepository.findById(1)).thenReturn(Optional.of(student));

        Student found = studentService.getStudentById(1);

        assertEquals(1, found.getStudentId());
        assertEquals("Ravi", found.getStudentName());
    }

    @Test
    void getAllStudents_returnsList() {
        Student second = new Student();
        second.setStudentId(2);
        second.setStudentName("Sita");
        when(studentRepository.findAll()).thenReturn(List.of(student, second));

        List<Student> result = studentService.getAllStudents();

        assertEquals(2, result.size());
    }

    // ---------------- Test 3: Student not found ----------------

    @Test
    void getStudentById_notFound_throwsException() {
        when(studentRepository.findById(99)).thenReturn(Optional.empty());

        StudentNotFoundException ex = assertThrows(StudentNotFoundException.class,
                () -> studentService.getStudentById(99));

        assertEquals("Student not found with id 99", ex.getMessage());
    }

    // ---------------- Test 4: Student deletion ----------------

    @Test
    void deleteStudent_success() {
        when(studentRepository.findById(1)).thenReturn(Optional.of(student));

        studentService.deleteStudent(1);

        verify(studentRepository, times(1)).delete(student);
    }

    @Test
    void deleteStudent_notFound_throwsException() {
        when(studentRepository.findById(99)).thenReturn(Optional.empty());

        assertThrows(StudentNotFoundException.class, () -> studentService.deleteStudent(99));

        verify(studentRepository, never()).delete(any(Student.class));
    }

    // ---------------- Extra: marks rules from Day 4 ----------------

    @Test
    void updateMarks_valid() {
        when(studentRepository.findById(1)).thenReturn(Optional.of(student));
        when(studentRepository.save(student)).thenReturn(student);

        Student updated = studentService.updateMarks(1, 95);

        assertEquals(95, updated.getMarks());
    }

    @Test
    void updateMarks_invalid_throwsException() {
        assertThrows(InvalidMarksException.class, () -> studentService.updateMarks(1, 150));
    }
}