package com.ifet.smartcampus.repository;

import com.ifet.smartcampus.model.Notice;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface NoticeRepository extends JpaRepository<Notice, Long> {
    List<Notice> findAllByOrderByIsPinnedDescPublishedAtDesc();
}
