package com.ifet.smartcampus.repository;

import com.ifet.smartcampus.model.ExamResult;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ExamResultRepository extends JpaRepository<ExamResult, Long> {
    List<ExamResult> findByStudentIdOrderBySemesterDescCourseCodeAsc(Long studentId);
}
