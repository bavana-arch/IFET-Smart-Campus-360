package com.ifet.smartcampus.repository;

import com.ifet.smartcampus.model.StudentProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface StudentProfileRepository extends JpaRepository<StudentProfile, Long> {
    Optional<StudentProfile> findByUserEmailIgnoreCase(String email);
    Optional<StudentProfile> findByRegisterNumberIgnoreCase(String registerNumber);
    List<StudentProfile> findByUserDepartmentCodeIgnoreCase(String code);
}
