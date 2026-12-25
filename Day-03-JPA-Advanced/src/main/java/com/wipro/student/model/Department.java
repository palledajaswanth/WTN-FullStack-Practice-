package com.wipro.student.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

@Entity
public class Department {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int deptId;

    private String deptName;

    // ONE department has MANY students.
    // mappedBy = "department" -> the foreign key lives in the students table (field "department" in Student)
    @OneToMany(mappedBy = "department")
    @JsonIgnoreProperties("department")   // stops infinite JSON loop: department -> students -> department ...
    private List<Student> students = new ArrayList<>();

    public Department() {
    }

    public int getDeptId() { return deptId; }
    public void setDeptId(int deptId) { this.deptId = deptId; }

    public String getDeptName() { return deptName; }
    public void setDeptName(String deptName) { this.deptName = deptName; }

    public List<Student> getStudents() { return students; }
    public void setStudents(List<Student> students) { this.students = students; }
}