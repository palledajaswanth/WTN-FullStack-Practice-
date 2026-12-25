package com.wipro.student.repository;

import com.wipro.student.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StudentRepository extends JpaRepository<Student, Integer> {

    // JpaRepository already gives us: save(), findAll(), findById(), deleteById()

    // Exercise 2: custom methods. Spring writes the SQL from the method name.
    List<Student> findByDepartment(String department);

    List<Student> findByStudentName(String studentName);

    List<Student> findByMarksGreaterThan(double marks);
}