package com.Shailesh.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;

/**
 * Represents a single item, amount, or document given to or taken from a beneficiary during a visit.
 */
@Entity
@Table(name = "visit_exchanges")
public class VisitExchange {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "visit_id", nullable = false)
    private Visit visit;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 10)
    private ExchangeDirection direction;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private ExchangeCategory category;

    @Column(name = "item_name", nullable = false, length = 120)
    private String itemName;

    @Column(nullable = false, precision = 12, scale = 2)
    private BigDecimal quantity;

    @Column(nullable = false, length = 30)
    private String unit;

    @Column(length = 300)
    private String notes;

    public Long getId() {
        return id;
    }

    public Visit getVisit() {
        return visit;
    }

    public void setVisit(Visit visit) {
        this.visit = visit;
    }

    public ExchangeDirection getDirection() {
        return direction;
    }

    public void setDirection(ExchangeDirection direction) {
        this.direction = direction;
    }

    public ExchangeCategory getCategory() {
        return category;
    }

    public void setCategory(ExchangeCategory category) {
        this.category = category;
    }

    public String getItemName() {
        return itemName;
    }

    public void setItemName(String itemName) {
        this.itemName = itemName;
    }

    public BigDecimal getQuantity() {
        return quantity;
    }

    public void setQuantity(BigDecimal quantity) {
        this.quantity = quantity;
    }

    public String getUnit() {
        return unit;
    }

    public void setUnit(String unit) {
        this.unit = unit;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }
}
