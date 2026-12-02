package com.aurum.marketdata;

import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class DemoController {
    private final DemoQuoteService quotes;
    public DemoController(DemoQuoteService quotes) { this.quotes = quotes; }

    @GetMapping("/api/status")
    public Map<String, String> status() {
        return Map.of("status", "UP", "mode", "SIMULATED", "storage", "IN_MEMORY",
                "trading", "PAPER_ONLY", "signal", "WAIT");
    }

    @GetMapping("/api/demo/quote")
    public DemoQuoteService.Quote quote() { return quotes.nextQuote(); }
}
