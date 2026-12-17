package com.Shailesh.dto;

import com.Shailesh.entity.NgoWorker;
import com.Shailesh.entity.Role;

import java.time.Instant;

/**
 * Response payload representing an NGO worker.
 */
public record WorkerResponse(
        Long id,
        String name,
        String email,
        String phone,
        Role role,
        boolean active,
        Instant createdAt
) {
    public static WorkerResponse from(NgoWorker worker) {
        return new WorkerResponse(
                worker.getId(),
                worker.getName(),
                worker.getEmail(),
                worker.getPhone(),
                worker.getRole(),
                worker.isActive(),
                worker.getCreatedAt()
        );
    }
}
