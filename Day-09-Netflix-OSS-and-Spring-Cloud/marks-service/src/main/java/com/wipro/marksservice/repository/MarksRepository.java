package com.wipro.marksservice.repository;

import com.wipro.marksservice.model.Marks;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MarksRepository extends JpaRepository<Marks, Integer> {

    List<Marks> findByStudentId(int studentId);

    List<Marks> findByCourseId(int courseId);
}