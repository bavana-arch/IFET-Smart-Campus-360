package com.ifet.smartcampus.repository;

import com.ifet.smartcampus.model.EventRegistration;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface EventRegistrationRepository extends JpaRepository<EventRegistration, Long> {
    List<EventRegistration> findByParticipantEmailIgnoreCase(String email);
    Optional<EventRegistration> findByEventIdAndParticipantEmailIgnoreCase(Long eventId, String email);
    long countByEventId(Long eventId);
}
