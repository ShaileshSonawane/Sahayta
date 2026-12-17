package com.Shailesh.dto;

import com.Shailesh.entity.Beneficiary;

import java.time.Instant;

/**
 * Response payload representing a beneficiary.
 */
public record BeneficiaryResponse(
        Long id,
        String name,
        String phone,
        String address,
        String villageOrArea,
        Integer householdSize,
        String notes,
        Instant createdAt
) {
    public static BeneficiaryResponse from(Beneficiary beneficiary) {
        return new BeneficiaryResponse(
                beneficiary.getId(),
                beneficiary.getName(),
                beneficiary.getPhone(),
                beneficiary.getAddress(),
                beneficiary.getVillageOrArea(),
                beneficiary.getHouseholdSize(),
                beneficiary.getNotes(),
                beneficiary.getCreatedAt()
        );
    }
}
