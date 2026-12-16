package com.student.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.student.ResponseStructure.ApiResponse;
import com.student.model.Student;
import com.student.service.StudentService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "*")
public class StudentController {

    @Autowired
    private StudentService service;

    @PostMapping
    public ResponseEntity<ApiResponse<Student>> create(@Valid @RequestBody Student s) {
        Student saved = service.save(s);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Student created successfully", saved));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<Student>>> getAll() {
        return ResponseEntity.ok(ApiResponse.success("All students fetched", service.getAll()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Student>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Student found", service.getById(id)));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Student>> update(@PathVariable Long id, @Valid @RequestBody Student s) {
        return ResponseEntity.ok(ApiResponse.success("Student updated successfully", service.update(id, s)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Object>> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.ok(ApiResponse.success("Student deleted successfully", null));
    }

    @GetMapping("/course/{course}")
    public ResponseEntity<ApiResponse<List<Student>>> getByCourse(@PathVariable String course) {
        return ResponseEntity.ok(ApiResponse.success("Students by course", service.getByCourse(course)));
    }

    @GetMapping("/search/{name}")
    public ResponseEntity<ApiResponse<List<Student>>> searchByName(@PathVariable String name) {
        return ResponseEntity.ok(ApiResponse.success("Search result", service.searchByName(name)));
    }

    @GetMapping("/toppers")
    public ResponseEntity<ApiResponse<List<Student>>> getToppers() {
        return ResponseEntity.ok(ApiResponse.success("Topper students", service.getToppers()));
    }
}