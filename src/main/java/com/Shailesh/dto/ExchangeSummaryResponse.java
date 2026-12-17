package com.Shailesh.dto;

import com.Shailesh.entity.ExchangeCategory;
import com.Shailesh.entity.ExchangeDirection;
import com.Shailesh.repository.VisitExchangeRepository;

import java.math.BigDecimal;

/**
 * Aggregated summary row for given/taken exchanges.
 */
public record ExchangeSummaryResponse(
        ExchangeDirection direction,
        ExchangeCategory category,
        String unit,
        BigDecimal totalQuantity,
        Long itemCount
) {
    public static ExchangeSummaryResponse from(VisitExchangeRepository.ExchangeAggregate agg) {
        return new ExchangeSummaryResponse(
                agg.getDirection(),
                agg.getCategory(),
                agg.getUnit(),
                agg.getTotalQuantity(),
                agg.getItemCount()
        );
    }
}
