package com.wipro.student.service;

import com.wipro.student.exception.DuplicateStudentException;
import com.wipro.student.exception.InvalidMarksException;
import com.wipro.student.exception.StudentNotFoundException;
import com.wipro.student.model.Student;
import com.wipro.student.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

// The service holds the business rules. This is where we THROW our custom exceptions.
@Service
public class StudentService {

    @Autowired
    private StudentRepository studentRepository;

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Student getStudentById(int id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new StudentNotFoundException("Student not found with id " + id));
    }

    public Student addStudent(Student student) {
        if (studentRepository.existsByEmail(student.getEmail())) {
            throw new DuplicateStudentException("Student already exists with email " + student.getEmail());
        }
        return studentRepository.save(student);
    }

    public Student updateStudent(int id, Student updated) {
        Student existing = getStudentById(id);   // throws StudentNotFoundException if missing
        existing.setStudentName(updated.getStudentName());
        existing.setDepartment(updated.getDepartment());
        existing.setEmail(updated.getEmail());
        existing.setMarks(updated.getMarks());
        return studentRepository.save(existing);
    }

    // Updates ONLY the marks. The marks come from the URL, so @Valid cannot check them.
    // That is why we check manually and throw InvalidMarksException.
    public Student updateMarks(int id, double marks) {
        if (marks < 0 || marks > 100) {
            throw new InvalidMarksException("Marks must be between 0 and 100, but got " + marks);
        }
        Student existing = getStudentById(id);
        existing.setMarks(marks);
        return studentRepository.save(existing);
    }

    public void deleteStudent(int id) {
        Student existing = getStudentById(id);
        studentRepository.delete(existing);
    }
}