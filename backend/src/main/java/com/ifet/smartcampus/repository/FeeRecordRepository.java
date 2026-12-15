package com.ifet.smartcampus.repository;

import com.ifet.smartcampus.model.FeeRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface FeeRecordRepository extends JpaRepository<FeeRecord, Long> {
    List<FeeRecord> findByStudentIdOrderBySemesterDesc(Long studentId);
}
