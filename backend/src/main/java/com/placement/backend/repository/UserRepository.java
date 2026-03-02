package com.placement.backend.repository;

import com.placement.backend.domain.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);

    long countByRole(com.placement.backend.domain.Role role);

    java.util.List<User> findByRole(com.placement.backend.domain.Role role);
}
