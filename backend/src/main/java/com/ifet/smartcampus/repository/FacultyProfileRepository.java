package com.ifet.smartcampus.repository;

import com.ifet.smartcampus.model.FacultyProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface FacultyProfileRepository extends JpaRepository<FacultyProfile, Long> {
    Optional<FacultyProfile> findByUserEmailIgnoreCase(String email);
}
