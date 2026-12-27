package com.wtn.studentservice.service;

import java.util.List;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import com.wtn.studentservice.entity.Student;
import com.wtn.studentservice.repository.StudentRepository;

import com.wtn.studentservice.kafka.StudentEventProducer;

@Service
public class StudentService {

    @Autowired
    private StudentRepository repository;
    
    @Autowired
    private StudentEventProducer studentEventProducer;

    public Student addStudent(Student student) {

        Student savedStudent = repository.save(student);

        studentEventProducer.sendStudentRegistrationEvent(savedStudent);

        return savedStudent;
    }

    public List<Student> getAllStudents() {
        return repository.findAll();
    }

    public Student getStudentById(int id) {

        return repository.findById(id).orElseThrow(
            () -> new ResponseStatusException(
                HttpStatus.NOT_FOUND, "Student not found"));
    }

    public Student updateStudent(int id, Student student) {

        Student existing = getStudentById(id);

        existing.setStudentName(student.getStudentName());
        existing.setDepartment(student.getDepartment());
        existing.setEmail(student.getEmail());
        existing.setMarks(student.getMarks());

        return repository.save(existing);
    }

    public String deleteStudent(int id) {

        repository.delete(getStudentById(id));

        return "Student deleted successfully";
    }

    public List<Student> getByDepartment(String department) {
        return repository.findByDepartment(department);
    }

    public List<Student> getByName(String name) {
        return repository.findByStudentName(name);
    }

    public List<Student> getByMarks(double marks) {
        return repository.findByMarksGreaterThan(marks);
    }
}