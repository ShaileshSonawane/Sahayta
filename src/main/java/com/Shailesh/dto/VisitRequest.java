package com.Shailesh.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.LocalDateTime;
import java.util.List;

/**
 * Request payload for logging a beneficiary visit with its given/taken exchanges.
 */
public record VisitRequest(
        @NotNull(message = "Worker ID is required")
        Long workerId,

        @NotNull(message = "Beneficiary ID is required")
        Long beneficiaryId,

        LocalDateTime visitDate,

        @Size(max = 200)
        String purpose,

        @Size(max = 500)
        String remarks,

        @Size(max = 200)
        String locationText,

        @NotEmpty(message = "At least one given or taken exchange is required")
        @Valid
        List<ExchangeRequest> exchanges
) {
}
