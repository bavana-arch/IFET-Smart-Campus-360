package com.ifet.smartcampus.repository;

import com.ifet.smartcampus.model.AlumniProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AlumniProfileRepository extends JpaRepository<AlumniProfile, Long> {
    List<AlumniProfile> findAllByOrderByGraduationYearDesc();
}
