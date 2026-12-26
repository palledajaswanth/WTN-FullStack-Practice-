package com.wipro.student.student;

import com.wipro.student.common.ResourceNotFoundException;
import com.wipro.student.department.DepartmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    @Autowired
    private StudentRepository studentRepository;

    // DEPENDENCY: Student module -> Department module
    @Autowired
    private DepartmentService departmentService;

    public Student addStudent(Student student) {
        departmentService.getDepartmentById(student.getDepartmentId());
        return studentRepository.save(student);
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Student getStudentById(int id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id " + id));
    }
}