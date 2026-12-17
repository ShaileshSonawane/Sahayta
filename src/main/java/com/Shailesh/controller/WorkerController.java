package com.Shailesh.controller;

import com.Shailesh.dto.WorkerRequest;
import com.Shailesh.dto.WorkerResponse;
import com.Shailesh.service.WorkerService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST endpoints for managing NGO workers.
 */
@RestController
@RequestMapping("/api/workers")
public class WorkerController {

    private final WorkerService workerService;

    public WorkerController(WorkerService workerService) {
        this.workerService = workerService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public WorkerResponse create(@Valid @RequestBody WorkerRequest request) {
        return workerService.create(request);
    }

    @GetMapping
    public List<WorkerResponse> listAll() {
        return workerService.listAll();
    }

    @GetMapping("/{id}")
    public WorkerResponse getById(@PathVariable Long id) {
        return workerService.getById(id);
    }
}
