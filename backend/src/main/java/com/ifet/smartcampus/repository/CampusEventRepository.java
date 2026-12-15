package com.ifet.smartcampus.repository;

import com.ifet.smartcampus.model.CampusEvent;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CampusEventRepository extends JpaRepository<CampusEvent, Long> {
    List<CampusEvent> findAllByOrderByEventDateAsc();
}
