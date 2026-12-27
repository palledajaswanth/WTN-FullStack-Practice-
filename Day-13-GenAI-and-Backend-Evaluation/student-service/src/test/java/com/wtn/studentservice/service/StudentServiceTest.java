package com.wtn.studentservice.service;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import java.util.List;
import java.util.Optional;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.wtn.studentservice.entity.Student;
import com.wtn.studentservice.repository.StudentRepository;
import com.wtn.studentservice.kafka.StudentEventProducer;

@ExtendWith(MockitoExtension.class)
class StudentServiceTest {

    @Mock
    private StudentRepository repository;

    @Mock
    private StudentEventProducer studentEventProducer;

    @InjectMocks
    private StudentService service;

    private Student student;

    @BeforeEach
    void setup() {

        student = new Student();

        student.setStudentId(101);
        student.setStudentName("Rahul");
        student.setDepartment("CSE");
        student.setEmail("rahul@example.com");
        student.setMarks(90);
    }

    @Test
    void testAddStudent() {

        when(repository.save(student)).thenReturn(student);

        Student result = service.addStudent(student);

        assertNotNull(result);
        assertEquals(101, result.getStudentId());
        assertEquals("Rahul", result.getStudentName());

        verify(repository).save(student);

        verify(studentEventProducer)
                .sendStudentRegistrationEvent(student);
    }

    @Test
    void testGetAllStudents() {

        when(repository.findAll())
                .thenReturn(List.of(student));

        List<Student> result = service.getAllStudents();

        assertEquals(1, result.size());
        assertEquals("Rahul", result.get(0).getStudentName());

        verify(repository).findAll();
    }

    @Test
    void testGetStudentById() {

        when(repository.findById(101))
                .thenReturn(Optional.of(student));

        Student result = service.getStudentById(101);

        assertNotNull(result);
        assertEquals(101, result.getStudentId());

        verify(repository).findById(101);
    }

    @Test
    void testStudentNotFound() {

        when(repository.findById(999))
                .thenReturn(Optional.empty());

        assertThrows(RuntimeException.class,
                () -> service.getStudentById(999));

        verify(repository).findById(999);
    }

    @Test
    void testKafkaEventNotPublishedWhenSaveFails() {

        when(repository.save(student))
                .thenThrow(new RuntimeException("Database error"));

        assertThrows(RuntimeException.class,
                () -> service.addStudent(student));

        verifyNoInteractions(studentEventProducer);
    }
}