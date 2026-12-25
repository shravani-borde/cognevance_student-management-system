package com.cognevance.studentmanagement.Repo;

import org.springframework.data.jpa.repository.JpaRepository;

import com.cognevance.studentmanagement.Model.Student;

public interface StudentRepo extends JpaRepository<Student, Long>{
	

}
