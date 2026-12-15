package com.ifet.smartcampus.repository;

import com.ifet.smartcampus.model.TimetableSlot;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TimetableSlotRepository extends JpaRepository<TimetableSlot, Long> {
    List<TimetableSlot> findByDepartmentIdAndSemesterOrderByPeriodNumberAsc(Long departmentId, Integer semester);
}
