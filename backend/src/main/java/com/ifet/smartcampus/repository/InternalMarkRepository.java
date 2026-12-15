package com.ifet.smartcampus.repository;

import com.ifet.smartcampus.model.InternalMark;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface InternalMarkRepository extends JpaRepository<InternalMark, Long> {
    List<InternalMark> findByStudentId(Long studentId);
    Optional<InternalMark> findByStudentIdAndCourseId(Long studentId, Long courseId);
}
