package com.ifet.smartcampus.repository;

import com.ifet.smartcampus.model.LostFoundItem;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface LostFoundItemRepository extends JpaRepository<LostFoundItem, Long> {
    List<LostFoundItem> findAllByOrderByCreatedAtDesc();
}
