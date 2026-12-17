package com.Shailesh.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/**
 * Request payload for creating or updating a beneficiary.
 */
public record BeneficiaryRequest(
        @NotBlank(message = "Beneficiary name is required")
        @Size(max = 120)
        String name,

        @Size(max = 20)
        String phone,

        @Size(max = 255)
        String address,

        @Size(max = 120)
        String villageOrArea,

        @Min(value = 1, message = "Household size must be at least 1")
        Integer householdSize,

        @Size(max = 500)
        String notes
) {
}
