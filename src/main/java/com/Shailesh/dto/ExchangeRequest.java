package com.Shailesh.dto;

import com.Shailesh.entity.ExchangeCategory;
import com.Shailesh.entity.ExchangeDirection;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;

/**
 * Request payload for a single given/taken item within a visit.
 */
public record ExchangeRequest(
        @NotNull(message = "Direction (GIVEN or TAKEN) is required")
        ExchangeDirection direction,

        @NotNull(message = "Category is required")
        ExchangeCategory category,

        @NotBlank(message = "Item name is required")
        @Size(max = 120)
        String itemName,

        @NotNull(message = "Quantity is required")
        @DecimalMin(value = "0.01", message = "Quantity must be positive")
        BigDecimal quantity,

        @NotBlank(message = "Unit is required")
        @Size(max = 30)
        String unit,

        @Size(max = 300)
        String notes
) {
}
