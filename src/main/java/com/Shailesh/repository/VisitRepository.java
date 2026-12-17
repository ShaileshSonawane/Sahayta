package com.Shailesh.repository;

import com.Shailesh.entity.Visit;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;

/**
 * Spring Data JPA repository for {@link Visit}.
 */
public interface VisitRepository extends JpaRepository<Visit, Long> {

    @Query("""
            SELECT DISTINCT v FROM Visit v
            JOIN FETCH v.worker
            JOIN FETCH v.beneficiary
            LEFT JOIN FETCH v.exchanges
            WHERE (:workerId IS NULL OR v.worker.id = :workerId)
              AND (:beneficiaryId IS NULL OR v.beneficiary.id = :beneficiaryId)
              AND (:fromDate IS NULL OR v.visitDate >= :fromDate)
              AND (:toDate IS NULL OR v.visitDate <= :toDate)
            ORDER BY v.visitDate DESC
            """)
    List<Visit> findFiltered(
            @Param("workerId") Long workerId,
            @Param("beneficiaryId") Long beneficiaryId,
            @Param("fromDate") LocalDateTime fromDate,
            @Param("toDate") LocalDateTime toDate
    );
}
