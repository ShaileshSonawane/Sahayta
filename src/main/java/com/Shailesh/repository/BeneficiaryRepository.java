package com.Shailesh.repository;

import com.Shailesh.entity.Beneficiary;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

/**
 * Spring Data JPA repository for {@link Beneficiary}.
 */
public interface BeneficiaryRepository extends JpaRepository<Beneficiary, Long> {

    @Query("""
            SELECT b FROM Beneficiary b
            WHERE LOWER(b.name) LIKE LOWER(CONCAT('%', :q, '%'))
               OR LOWER(COALESCE(b.phone, '')) LIKE LOWER(CONCAT('%', :q, '%'))
               OR LOWER(COALESCE(b.villageOrArea, '')) LIKE LOWER(CONCAT('%', :q, '%'))
            ORDER BY b.createdAt DESC
            """)
    List<Beneficiary> search(@Param("q") String query);
}
