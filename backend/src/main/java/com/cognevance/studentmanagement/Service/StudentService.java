package com.cognevance.studentmanagement.Service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.cognevance.studentmanagement.Model.Student;
import com.cognevance.studentmanagement.Repo.StudentRepo;

import jakarta.persistence.EntityNotFoundException;

@Service
public class StudentService {
	
	private StudentRepo repo;
	
	public StudentService(StudentRepo repo) {
		this.repo = repo;
	}

	public List<Student> getAllStudents() {		
		return repo.findAll();
	}

	public long getStudentCount() {
	    return repo.count();
	}
	
	public Student getStudent(Long id) {
		return repo.findById(id).orElseThrow(
				() -> new EntityNotFoundException("Student not found with id : " + id)
				);
	}

	public Student addStudent(Student std) {
		return repo.save(std);
	}

	public void deleteStudent(Long id) {
		Student s1 = repo.findById(id).orElseThrow(
				() -> new EntityNotFoundException("Student not found with id : " + id)
				);
			
		repo.delete(s1);
	}

	@Transactional
	public Student updateStudent(Long id, Student std) {
		Student s1 = repo.findById(id)
				.orElseThrow(() -> new EntityNotFoundException("Student not found with id: " + id));
		
		s1.setDomain(std.getDomain());
		s1.setName(std.getName());
		s1.setPercentile(std.getPercentile());
		s1.setProgramName(std.getProgramName());
		s1.setRankPosition(std.getRankPosition());
		s1.setSemester(std.getSemester());
		s1.setSpecialisation(std.getSpecialisation());
		
		return repo.save(s1);
	}
	

}
