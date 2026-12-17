package com.Shailesh.controller;

import com.Shailesh.dto.BeneficiaryRequest;
import com.Shailesh.dto.BeneficiaryResponse;
import com.Shailesh.service.BeneficiaryService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST endpoints for managing beneficiaries.
 */
@RestController
@RequestMapping("/api/beneficiaries")
public class BeneficiaryController {

    private final BeneficiaryService beneficiaryService;

    public BeneficiaryController(BeneficiaryService beneficiaryService) {
        this.beneficiaryService = beneficiaryService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public BeneficiaryResponse create(@Valid @RequestBody BeneficiaryRequest request) {
        return beneficiaryService.create(request);
    }

    @GetMapping
    public List<BeneficiaryResponse> search(@RequestParam(required = false) String search) {
        return beneficiaryService.search(search);
    }

    @GetMapping("/{id}")
    public BeneficiaryResponse getById(@PathVariable Long id) {
        return beneficiaryService.getById(id);
    }

    @PutMapping("/{id}")
    public BeneficiaryResponse update(
            @PathVariable Long id,
            @Valid @RequestBody BeneficiaryRequest request
    ) {
        return beneficiaryService.update(id, request);
    }
}
