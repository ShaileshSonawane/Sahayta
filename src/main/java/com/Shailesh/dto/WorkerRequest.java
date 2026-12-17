package com.Shailesh.dto;

import com.Shailesh.entity.Role;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/**
 * Request payload for creating or updating an NGO worker.
 */
public record WorkerRequest(
        @NotBlank(message = "Worker name is required")
        @Size(max = 120)
        String name,

        @NotBlank(message = "Email is required")
        @Email(message = "Invalid email format")
        @Size(max = 150)
        String email,

        @Size(max = 20)
        String phone,

        Role role
) {
}
