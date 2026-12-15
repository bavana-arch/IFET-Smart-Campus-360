package com.ifet.smartcampus.repository;

import com.ifet.smartcampus.model.Course;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface CourseRepository extends JpaRepository<Course, Long> {
    Optional<Course> findByCourseCodeIgnoreCase(String courseCode);
    List<Course> findByDepartmentIdAndSemester(Long departmentId, Integer semester);
    List<Course> findByFacultyId(Long facultyId);
}
