package com.cognevance.studentmanagement.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.cognevance.studentmanagement.Model.Student;
import com.cognevance.studentmanagement.Service.StudentService;
import java.util.List;


@RestController
@RequestMapping("/api/students")
public class StudentController {
	
	@Autowired
	StudentService service;
	
	public StudentController(StudentService service) {
		this.service = service;
	}
	
	//get all std
	@GetMapping()
	public List<Student> getAllStudents(){
		return service.getAllStudents();
	}

	// count
	@GetMapping("/count")
	public long getStudentCount() {
	    return service.getStudentCount();
	}
	
	// get 1 std
	@GetMapping("/{id}")
	public Student getStudent(@PathVariable("id") Long id) {
		return service.getStudent(id);
	}
	
	//add
	@PostMapping()
	public Student addStudent(@RequestBody Student std) {
		return service.addStudent(std);		
	}
	
	//delete
	@DeleteMapping("/{id}")
	public String deleteStudent(@PathVariable("id") Long id) {
		service.deleteStudent(id);
		
		return "Student Deleted Successfully!";
	}
	
	//update
	@PutMapping("/{id}")
	public Student updateStudent(@RequestBody Student std, @PathVariable("id") Long id) {
		return service.updateStudent(id, std);
	}
	
	
}
