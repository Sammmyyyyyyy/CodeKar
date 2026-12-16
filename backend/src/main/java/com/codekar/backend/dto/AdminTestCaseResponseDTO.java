package com.codekar.backend.dto;

import lombok.Builder;
import lombok.Data;

@Builder
@Data
public class AdminTestCaseResponseDTO {
    private Long id;
    private String input;
    private String expected_output;
    private boolean isSample;
    private Long problem_id;
    private Integer orderNo;
}
