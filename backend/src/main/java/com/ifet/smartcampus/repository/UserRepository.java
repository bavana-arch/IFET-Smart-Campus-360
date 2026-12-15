package com.ifet.smartcampus.repository;

import com.ifet.smartcampus.model.Role;
import com.ifet.smartcampus.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmailIgnoreCase(String email);
    List<User> findByRole(Role role);
    long countByRole(Role role);
}
