package com.ifet.smartcampus.repository;

import com.ifet.smartcampus.model.DigitalLibraryResource;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface DigitalLibraryResourceRepository extends JpaRepository<DigitalLibraryResource, Long> {
    List<DigitalLibraryResource> findByDepartmentCodeIgnoreCase(String departmentCode);
}
