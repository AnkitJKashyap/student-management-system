package com.student.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.student.exception.StudentNotFoundException;
import com.student.model.Student;
import com.student.repository.StudentRepository;

@Service
public class StudentService {

	private StudentRepository repo;
	public StudentService(StudentRepository repo) {
		this.repo=repo;
	}
	
	public Student save(Student s) {
		return repo.save(s);
	}
	
	public List<Student> getAll(){
		return repo.findAll();
	}
	
	public Student getById(Long id) {
	    return repo.findById(id).orElseThrow(() -> new StudentNotFoundException(id));
	}
	
	public Student update(Long id, Student newData) {
        Student s = getById(id);
        s.setName(newData.getName());
        s.setEmail(newData.getEmail());
        s.setPhone(newData.getPhone());
        s.setCourse(newData.getCourse());
        s.setBranch(newData.getBranch());
        s.setSemester(newData.getSemester());
        s.setCgpa(newData.getCgpa());
        return repo.save(s);
    }
	
	public void delete(Long id) {
        repo.deleteById(id);
    }

    public List<Student> getByCourse(String course) {
        return repo.findByCourse(course);
    }

    public List<Student> searchByName(String name) {
        return repo.findByNameContainingIgnoreCase(name);
    }

    public List<Student> getToppers() {
        return repo.findTopperStudents();
    }
}
