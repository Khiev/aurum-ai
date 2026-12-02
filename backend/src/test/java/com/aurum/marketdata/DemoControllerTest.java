package com.aurum.marketdata;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class DemoControllerTest {
    @Autowired MockMvc mvc;
    @Test void statusIsPaperOnly() throws Exception {
        mvc.perform(get("/api/status")).andExpect(status().isOk())
            .andExpect(jsonPath("$.trading").value("PAPER_ONLY"))
            .andExpect(jsonPath("$.storage").value("IN_MEMORY"));
    }
    @Test void quoteIsSynthetic() throws Exception {
        mvc.perform(get("/api/demo/quote")).andExpect(status().isOk())
            .andExpect(jsonPath("$.source").value("SIMULATED"))
            .andExpect(jsonPath("$.signal").value("WAIT"));
    }
}
