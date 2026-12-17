package com.Shailesh.controller;

import com.Shailesh.dto.VisitRequest;
import com.Shailesh.dto.VisitResponse;
import com.Shailesh.service.VisitService;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

/**
 * REST endpoints for logging and querying beneficiary visits.
 */
@RestController
@RequestMapping("/api/visits")
public class VisitController {

    private final VisitService visitService;

    public VisitController(VisitService visitService) {
        this.visitService = visitService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public VisitResponse logVisit(@Valid @RequestBody VisitRequest request) {
        return visitService.logVisit(request);
    }

    @GetMapping
    public List<VisitResponse> listVisits(
            @RequestParam(required = false) Long workerId,
            @RequestParam(required = false) Long beneficiaryId,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime from,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime to
    ) {
        return visitService.listVisits(workerId, beneficiaryId, from, to);
    }

    @GetMapping("/{id}")
    public VisitResponse getById(@PathVariable Long id) {
        return visitService.getById(id);
    }
}
