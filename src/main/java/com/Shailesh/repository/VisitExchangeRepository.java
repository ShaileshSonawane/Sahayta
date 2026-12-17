package com.Shailesh.repository;

import com.Shailesh.entity.ExchangeCategory;
import com.Shailesh.entity.ExchangeDirection;
import com.Shailesh.entity.VisitExchange;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

/**
 * Spring Data JPA repository for {@link VisitExchange}.
 */
public interface VisitExchangeRepository extends JpaRepository<VisitExchange, Long> {

    interface ExchangeAggregate {
        ExchangeDirection getDirection();
        ExchangeCategory getCategory();
        String getUnit();
        BigDecimal getTotalQuantity();
        Long getItemCount();
    }

    @Query("""
            SELECT e.direction AS direction,
                   e.category AS category,
                   e.unit AS unit,
                   SUM(e.quantity) AS totalQuantity,
                   COUNT(e) AS itemCount
            FROM VisitExchange e
            JOIN e.visit v
            WHERE (:fromDate IS NULL OR v.visitDate >= :fromDate)
              AND (:toDate IS NULL OR v.visitDate <= :toDate)
            GROUP BY e.direction, e.category, e.unit
            ORDER BY e.direction, e.category
            """)
    List<ExchangeAggregate> summarizeExchanges(
            @Param("fromDate") LocalDateTime fromDate,
            @Param("toDate") LocalDateTime toDate
    );
}
