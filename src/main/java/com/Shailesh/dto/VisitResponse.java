package com.Shailesh.dto;

import com.Shailesh.entity.Visit;

import java.time.Instant;
import java.time.LocalDateTime;
import java.util.List;

/**
 * Response payload representing a beneficiary visit and its exchanges.
 */
public record VisitResponse(
        Long id,
        Long workerId,
        String workerName,
        Long beneficiaryId,
        String beneficiaryName,
        LocalDateTime visitDate,
        String purpose,
        String remarks,
        String locationText,
        List<ExchangeResponse> exchanges,
        Instant createdAt
) {
    public static VisitResponse from(Visit visit) {
        return new VisitResponse(
                visit.getId(),
                visit.getWorker().getId(),
                visit.getWorker().getName(),
                visit.getBeneficiary().getId(),
                visit.getBeneficiary().getName(),
                visit.getVisitDate(),
                visit.getPurpose(),
                visit.getRemarks(),
                visit.getLocationText(),
                visit.getExchanges().stream().map(ExchangeResponse::from).toList(),
                visit.getCreatedAt()
        );
    }
}
