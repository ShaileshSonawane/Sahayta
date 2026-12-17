package com.Shailesh.service;

import com.Shailesh.dto.BeneficiaryRequest;
import com.Shailesh.dto.BeneficiaryResponse;
import com.Shailesh.entity.Beneficiary;
import com.Shailesh.exception.ResourceNotFoundException;
import com.Shailesh.repository.BeneficiaryRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Business logic for managing beneficiaries.
 */
@Service
public class BeneficiaryService {

    private final BeneficiaryRepository beneficiaryRepository;

    public BeneficiaryService(BeneficiaryRepository beneficiaryRepository) {
        this.beneficiaryRepository = beneficiaryRepository;
    }

    @Transactional
    public BeneficiaryResponse create(BeneficiaryRequest request) {
        Beneficiary beneficiary = new Beneficiary();
        applyRequest(beneficiary, request);
        return BeneficiaryResponse.from(beneficiaryRepository.save(beneficiary));
    }

    @Transactional
    public BeneficiaryResponse update(Long id, BeneficiaryRequest request) {
        Beneficiary beneficiary = findEntity(id);
        applyRequest(beneficiary, request);
        return BeneficiaryResponse.from(beneficiaryRepository.save(beneficiary));
    }

    @Transactional(readOnly = true)
    public List<BeneficiaryResponse> search(String query) {
        List<Beneficiary> results = (query == null || query.isBlank())
                ? beneficiaryRepository.findAll()
                : beneficiaryRepository.search(query.trim());
        return results.stream().map(BeneficiaryResponse::from).toList();
    }

    @Transactional(readOnly = true)
    public BeneficiaryResponse getById(Long id) {
        return BeneficiaryResponse.from(findEntity(id));
    }

    public Beneficiary findEntity(Long id) {
        return beneficiaryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Beneficiary not found: " + id));
    }

    private void applyRequest(Beneficiary beneficiary, BeneficiaryRequest request) {
        beneficiary.setName(request.name().trim());
        beneficiary.setPhone(request.phone());
        beneficiary.setAddress(request.address());
        beneficiary.setVillageOrArea(request.villageOrArea());
        beneficiary.setHouseholdSize(request.householdSize());
        beneficiary.setNotes(request.notes());
    }
}
