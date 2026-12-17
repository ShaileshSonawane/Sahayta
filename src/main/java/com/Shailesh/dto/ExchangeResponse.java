package com.Shailesh.dto;

import com.Shailesh.entity.ExchangeCategory;
import com.Shailesh.entity.ExchangeDirection;
import com.Shailesh.entity.VisitExchange;

import java.math.BigDecimal;

/**
 * Response payload for a single given/taken item within a visit.
 */
public record ExchangeResponse(
        Long id,
        ExchangeDirection direction,
        ExchangeCategory category,
        String itemName,
        BigDecimal quantity,
        String unit,
        String notes
) {
    public static ExchangeResponse from(VisitExchange exchange) {
        return new ExchangeResponse(
                exchange.getId(),
                exchange.getDirection(),
                exchange.getCategory(),
                exchange.getItemName(),
                exchange.getQuantity(),
                exchange.getUnit(),
                exchange.getNotes()
        );
    }
}
