package com.ifet.smartcampus.repository;

import com.ifet.smartcampus.model.StudyMaterial;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface StudyMaterialRepository extends JpaRepository<StudyMaterial, Long> {
    List<StudyMaterial> findByDepartmentIdOrderByUploadedAtDesc(Long departmentId);
    List<StudyMaterial> findAllByOrderByUploadedAtDesc();
}
