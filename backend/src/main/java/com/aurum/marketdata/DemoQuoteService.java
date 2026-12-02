package com.aurum.marketdata;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.concurrent.atomic.AtomicLong;
import org.springframework.stereotype.Service;

@Service
public class DemoQuoteService {
    private final AtomicLong sequence = new AtomicLong();

    public Quote nextQuote() {
        long tick = sequence.getAndIncrement();
        BigDecimal bid = BigDecimal.valueOf(200000 + Math.floorMod(tick, 100), 2);
        return new Quote("XAU/USD", "SIMULATED", bid, bid.add(new BigDecimal("0.20")),
                Instant.now(), tick, "WAIT");
    }

    public record Quote(String instrument, String source, BigDecimal bid, BigDecimal ask,
                        Instant timestamp, long sequence, String signal) {}
}
