package com.wipro.student.repository;

import com.wipro.student.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface StudentRepository extends JpaRepository<Student, Integer> {

    // Used to detect duplicates (two students with the same email)
    boolean existsByEmail(String email);
}