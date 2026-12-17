package com.Shailesh.service;

import com.Shailesh.dto.ExchangeRequest;
import com.Shailesh.dto.ExchangeSummaryResponse;
import com.Shailesh.dto.VisitRequest;
import com.Shailesh.dto.VisitResponse;
import com.Shailesh.entity.Beneficiary;
import com.Shailesh.entity.NgoWorker;
import com.Shailesh.entity.Visit;
import com.Shailesh.entity.VisitExchange;
import com.Shailesh.exception.ResourceNotFoundException;
import com.Shailesh.repository.VisitExchangeRepository;
import com.Shailesh.repository.VisitRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

/**
 * Business logic for logging beneficiary visits and summarizing given/taken exchanges.
 */
@Service
public class VisitService {

    private final VisitRepository visitRepository;
    private final VisitExchangeRepository exchangeRepository;
    private final WorkerService workerService;
    private final BeneficiaryService beneficiaryService;

    public VisitService(
            VisitRepository visitRepository,
            VisitExchangeRepository exchangeRepository,
            WorkerService workerService,
            BeneficiaryService beneficiaryService
    ) {
        this.visitRepository = visitRepository;
        this.exchangeRepository = exchangeRepository;
        this.workerService = workerService;
        this.beneficiaryService = beneficiaryService;
    }

    @Transactional
    public VisitResponse logVisit(VisitRequest request) {
        NgoWorker worker = workerService.findEntity(request.workerId());
        Beneficiary beneficiary = beneficiaryService.findEntity(request.beneficiaryId());

        Visit visit = new Visit();
        visit.setWorker(worker);
        visit.setBeneficiary(beneficiary);
        visit.setVisitDate(request.visitDate() != null ? request.visitDate() : LocalDateTime.now());
        visit.setPurpose(request.purpose());
        visit.setRemarks(request.remarks());
        visit.setLocationText(request.locationText());

        for (ExchangeRequest item : request.exchanges()) {
            VisitExchange exchange = new VisitExchange();
            exchange.setDirection(item.direction());
            exchange.setCategory(item.category());
            exchange.setItemName(item.itemName().trim());
            exchange.setQuantity(item.quantity());
            exchange.setUnit(item.unit().trim());
            exchange.setNotes(item.notes());
            visit.addExchange(exchange);
        }

        return VisitResponse.from(visitRepository.save(visit));
    }

    @Transactional(readOnly = true)
    public List<VisitResponse> listVisits(
            Long workerId,
            Long beneficiaryId,
            LocalDateTime fromDate,
            LocalDateTime toDate
    ) {
        return visitRepository.findFiltered(workerId, beneficiaryId, fromDate, toDate).stream()
                .map(VisitResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public VisitResponse getById(Long id) {
        Visit visit = visitRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Visit not found: " + id));
        return VisitResponse.from(visit);
    }

    @Transactional(readOnly = true)
    public List<ExchangeSummaryResponse> summarizeExchanges(LocalDateTime fromDate, LocalDateTime toDate) {
        return exchangeRepository.summarizeExchanges(fromDate, toDate).stream()
                .map(ExchangeSummaryResponse::from)
                .toList();
    }
}
