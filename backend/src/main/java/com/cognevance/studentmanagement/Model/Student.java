package com.cognevance.studentmanagement.Model;

import jakarta.persistence.*;

import java.math.BigDecimal;

@Entity
@Table(name = "students")
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(name = "program_name", nullable = false)
    private String programName;

    private String specialisation;

    @Column(nullable = false)
    private String semester;

    private String domain;

    @Column(name = "rank_position")
    private Integer rankPosition;

    private BigDecimal percentile;

    
    public Student() {
    	
    }
    
    
	public Student(Long id, String name, String programName, String specialisation, String semester, String domain,
			Integer rankPosition, BigDecimal percentile) {
		super();
		this.id = id;
		this.name = name;
		this.programName = programName;
		this.specialisation = specialisation;
		this.semester = semester;
		this.domain = domain;
		this.rankPosition = rankPosition;
		this.percentile = percentile;
	}





	public Long getId() {
		return id;
	}





	public void setId(Long id) {
		this.id = id;
	}





	public String getName() {
		return name;
	}





	public void setName(String name) {
		this.name = name;
	}





	public String getProgramName() {
		return programName;
	}





	public void setProgramName(String programName) {
		this.programName = programName;
	}





	public String getSpecialisation() {
		return specialisation;
	}





	public void setSpecialisation(String specialisation) {
		this.specialisation = specialisation;
	}





	public String getSemester() {
		return semester;
	}





	public void setSemester(String semester) {
		this.semester = semester;
	}





	public String getDomain() {
		return domain;
	}





	public void setDomain(String domain) {
		this.domain = domain;
	}





	public Integer getRankPosition() {
		return rankPosition;
	}





	public void setRankPosition(Integer rankPosition) {
		this.rankPosition = rankPosition;
	}





	public BigDecimal getPercentile() {
		return percentile;
	}





	public void setPercentile(BigDecimal percentile) {
		this.percentile = percentile;
	}





	@Override
	public String toString() {
		return "Student [id=" + id + ", name=" + name + ", programName=" + programName + ", specialisation="
				+ specialisation + ", semester=" + semester + ", domain=" + domain + ", rankPosition=" + rankPosition
				+ ", percentile=" + percentile + "]";
	}
    
    
}