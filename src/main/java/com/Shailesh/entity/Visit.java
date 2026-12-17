package com.Shailesh.entity;

import jakarta.persistence.*;
import java.time.Instant;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * Represents a field visit conducted by an NGO worker to a beneficiary,
 * along with the items/amounts given and taken during the visit.
 */
@Entity
@Table(name = "visits")
public class Visit {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "worker_id", nullable = false)
    private NgoWorker worker;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "beneficiary_id", nullable = false)
    private Beneficiary beneficiary;

    @Column(name = "visit_date", nullable = false)
    private LocalDateTime visitDate;

    @Column(length = 200)
    private String purpose;

    @Column(length = 500)
    private String remarks;

    @Column(name = "location_text", length = 200)
    private String locationText;

    @OneToMany(mappedBy = "visit", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<VisitExchange> exchanges = new ArrayList<>();

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    @PrePersist
    protected void onCreate() {
        this.createdAt = Instant.now();
        if (this.visitDate == null) {
            this.visitDate = LocalDateTime.now();
        }
    }

    public void addExchange(VisitExchange exchange) {
        exchanges.add(exchange);
        exchange.setVisit(this);
    }

    public Long getId() {
        return id;
    }

    public NgoWorker getWorker() {
        return worker;
    }

    public void setWorker(NgoWorker worker) {
        this.worker = worker;
    }

    public Beneficiary getBeneficiary() {
        return beneficiary;
    }

    public void setBeneficiary(Beneficiary beneficiary) {
        this.beneficiary = beneficiary;
    }

    public LocalDateTime getVisitDate() {
        return visitDate;
    }

    public void setVisitDate(LocalDateTime visitDate) {
        this.visitDate = visitDate;
    }

    public String getPurpose() {
        return purpose;
    }

    public void setPurpose(String purpose) {
        this.purpose = purpose;
    }

    public String getRemarks() {
        return remarks;
    }

    public void setRemarks(String remarks) {
        this.remarks = remarks;
    }

    public String getLocationText() {
        return locationText;
    }

    public void setLocationText(String locationText) {
        this.locationText = locationText;
    }

    public List<VisitExchange> getExchanges() {
        return exchanges;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }
}
