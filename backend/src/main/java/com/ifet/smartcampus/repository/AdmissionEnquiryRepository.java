package com.ifet.smartcampus.repository;

import com.ifet.smartcampus.model.AdmissionEnquiry;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AdmissionEnquiryRepository extends JpaRepository<AdmissionEnquiry, Long> {
    List<AdmissionEnquiry> findAllByOrderByCreatedAtDesc();
}
