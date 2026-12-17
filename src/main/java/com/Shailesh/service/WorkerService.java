package com.Shailesh.service;

import com.Shailesh.dto.WorkerRequest;
import com.Shailesh.dto.WorkerResponse;
import com.Shailesh.entity.NgoWorker;
import com.Shailesh.entity.Role;
import com.Shailesh.exception.ResourceNotFoundException;
import com.Shailesh.repository.NgoWorkerRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Business logic for managing NGO workers.
 */
@Service
public class WorkerService {

    private final NgoWorkerRepository workerRepository;

    public WorkerService(NgoWorkerRepository workerRepository) {
        this.workerRepository = workerRepository;
    }

    @Transactional
    public WorkerResponse create(WorkerRequest request) {
        if (workerRepository.existsByEmailIgnoreCase(request.email())) {
            throw new IllegalArgumentException("A worker with email '" + request.email() + "' already exists");
        }
        NgoWorker worker = new NgoWorker();
        worker.setName(request.name().trim());
        worker.setEmail(request.email().trim().toLowerCase());
        worker.setPhone(request.phone());
        worker.setRole(request.role() != null ? request.role() : Role.FIELD_WORKER);
        return WorkerResponse.from(workerRepository.save(worker));
    }

    @Transactional(readOnly = true)
    public List<WorkerResponse> listAll() {
        return workerRepository.findAll().stream()
                .map(WorkerResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public WorkerResponse getById(Long id) {
        return WorkerResponse.from(findEntity(id));
    }

    public NgoWorker findEntity(Long id) {
        return workerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Worker not found: " + id));
    }
}
