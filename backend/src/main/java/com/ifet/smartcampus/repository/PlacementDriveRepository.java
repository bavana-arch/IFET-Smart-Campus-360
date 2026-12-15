package com.ifet.smartcampus.repository;

import com.ifet.smartcampus.model.PlacementDrive;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PlacementDriveRepository extends JpaRepository<PlacementDrive, Long> {
    List<PlacementDrive> findByIsInternshipOrderByDriveDateAsc(boolean isInternship);
}
