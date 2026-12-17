package com.Shailesh.repository;

import com.Shailesh.entity.NgoWorker;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

/**
 * Spring Data JPA repository for {@link NgoWorker}.
 */
public interface NgoWorkerRepository extends JpaRepository<NgoWorker, Long> {

    Optional<NgoWorker> findByEmailIgnoreCase(String email);

    boolean existsByEmailIgnoreCase(String email);
}
