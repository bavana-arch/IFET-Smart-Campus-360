package com.ifet.smartcampus.repository;

import com.ifet.smartcampus.model.Grievance;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface GrievanceRepository extends JpaRepository<Grievance, Long> {
    List<Grievance> findAllByOrderByCreatedAtDesc();
    List<Grievance> findByReporterEmailIgnoreCaseOrderByCreatedAtDesc(String email);
}
