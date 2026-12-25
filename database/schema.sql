CREATE DATABASE student_management;
use student_management;

CREATE TABLE students(
	id bigint auto_increment primary key,
    name varchar(100),
    program_name varchar(50),
    specialisation varchar(150),
    semester varchar(10),
    domain varchar(50),
    rank_position int,
    percentile decimal(10,8)
);

show tables;

select * from students;

select count(*) from students;