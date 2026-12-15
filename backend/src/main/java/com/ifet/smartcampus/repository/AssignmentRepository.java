package com.ifet.smartcampus.repository;

import com.ifet.smartcampus.model.Assignment;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AssignmentRepository extends JpaRepository<Assignment, Long> {
    List<Assignment> findByCourseDepartmentIdOrderByDueDateAsc(Long departmentId);
    List<Assignment> findAllByOrderByDueDateAsc();
}
