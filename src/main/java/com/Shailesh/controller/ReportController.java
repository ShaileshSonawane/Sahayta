package com.Shailesh.controller;

import com.Shailesh.dto.ExchangeSummaryResponse;
import com.Shailesh.service.VisitService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.util.List;

/**
 * REST endpoints for summary reports of given and taken exchanges.
 */
@RestController
@RequestMapping("/api/reports")
public class ReportController {

    private final VisitService visitService;

    public ReportController(VisitService visitService) {
        this.visitService = visitService;
    }

    @GetMapping("/summary")
    public List<ExchangeSummaryResponse> getSummary(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime from,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime to
    ) {
        return visitService.summarizeExchanges(from, to);
    }
}
