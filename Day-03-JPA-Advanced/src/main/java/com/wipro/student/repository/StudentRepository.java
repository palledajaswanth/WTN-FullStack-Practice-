package com.wipro.student.repository;

import com.wipro.student.model.Student;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StudentRepository extends JpaRepository<Student, Integer> {

    // ---------- Exercise 1: students of one department, page by page ----------
    // "Department" + "DeptName" -> goes into student.department.deptName
    Page<Student> findByDepartmentDeptName(String deptName, Pageable pageable);

    // ---------- Exercise 3: custom JPQL queries ----------
    // JPQL uses CLASS and FIELD names (Student, studentName), NOT table/column names.

    // 1. marks between two values
    @Query("SELECT s FROM Student s WHERE s.marks BETWEEN :min AND :max")
    List<Student> findByMarksRange(@Param("min") double min, @Param("max") double max);

    // 2. search by part of the name (not case sensitive)
    @Query("SELECT s FROM Student s WHERE LOWER(s.studentName) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    List<Student> searchByName(@Param("keyword") String keyword);

    // 3. students of a department who scored above some marks
    @Query("SELECT s FROM Student s WHERE s.department.deptName = :dept AND s.marks > :marks")
    List<Student> findByDepartmentAndMarksAbove(@Param("dept") String dept, @Param("marks") double marks);

    // 4. average marks of all students
    @Query("SELECT AVG(s.marks) FROM Student s")
    Double findAverageMarks();
}