package com.aurum.marketdata;

import org.junit.jupiter.api.Test;
import static org.assertj.core.api.Assertions.assertThat;

class DemoQuoteServiceTest {
    @Test void syntheticQuotesAreOrderedAndNeverActionable() {
        var service = new DemoQuoteService();
        var first = service.nextQuote();
        var second = service.nextQuote();
        assertThat(first.source()).isEqualTo("SIMULATED");
        assertThat(first.signal()).isEqualTo("WAIT");
        assertThat(first.ask()).isGreaterThan(first.bid());
        assertThat(second.sequence()).isEqualTo(first.sequence() + 1);
        assertThat(second.timestamp()).isNotNull();
    }
}
