package com.wtn.marksservice.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.wtn.marksservice.entity.Marks;

public interface MarksRepository
        extends JpaRepository<Marks, Integer> {

    List<Marks> findByStudentId(int studentId);

    List<Marks> findByCourseId(int courseId);
}