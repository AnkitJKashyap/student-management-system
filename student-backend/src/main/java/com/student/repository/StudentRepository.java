package com.student.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.student.model.Student;

public interface StudentRepository extends JpaRepository<Student, Long>{
	
	List<Student> findByCourse(String course);
    List<Student> findByNameContainingIgnoreCase(String name);
    List<Student> findByCgpaGreaterThanEqual(Double cgpa);

    @Query("SELECT s FROM Student s WHERE s.cgpa >= 7.0 ORDER BY s.cgpa DESC")
    List<Student> findTopperStudents();

}
